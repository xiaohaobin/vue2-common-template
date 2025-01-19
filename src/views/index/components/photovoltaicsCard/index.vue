<!-- 光伏发电 -->
<template>
  <el-card class="card-container" shadow="never">
    <div class="card-header flex-space-between" slot="header">
      <!-- 设备title/提示 -->
      <div class="header-item flex-center">
        <span class="header-title mr-10">{{ cardTitle }}</span>
        <popover-icon :content="titleTip" :icon="'xinxizhushi'" />
      </div>
      <!-- 刷新/退出图标 -->
      <div class="header-item flex-center">
        <svg class="iconpark-icon icon-scale" @click="onRefresh"><use href="#shuaxin"></use></svg>
        <svg class="iconpark-icon icon-scale ml-20" @click="handleSmall"><use href="#guanbi"></use></svg>
      </div>
    </div>
    <div class="card-content">
      <!-- 时间选择器 -->
      <div class="box-btn flex-flex-end mb-20">
        <diyDatePicker :btn-list="btnList" @handleBtnChange="handleBtnChange" />
      </div>
      <!-- 占比 -->
      <div class="box-proportion flex-center">
        <div class="box-system flex-center-middle">
          <span class="value mb-10">{{ $utils.formatPowerNumber(energyData.value, energyData.unit) }}</span>
          <div class="flex-center-middle">
            <popover-icon class="mr-5" :content="energyData.tip" :icon="'xinxizhushi'" />
            <span class="mr-5">{{ energyData.label }}</span>
            <span>({{ $utils.getUnitByNumber(energyData.value, energyData.unit) }})</span>
          </div>
        </div>
        <div class="box-self-grid flex-center-middle" v-for="(v, i) in energyList" :key="i">
          <vab-chart autoresize :option="v.option" />
          <span class="value">{{ $utils.formatPowerNumber(v.value, v.unit) }}</span>
          <div class="flex-center-middle">
            <popover-icon class="mr-5" :content="v.tip" :icon="'xinxizhushi'" />
            <span class="mr-5">{{ v.label }}</span>
            <span>({{ $utils.getUnitByNumber(v.value, v.unit) }})</span>
          </div>
        </div>
      </div>
      <!-- 图表 -->
      <div class="box-content">
        <vab-chart ref="chart" autoresize class="box-echarts" :option="option" v-if="chartData.ppvList.length > 0" />
        <chartsNoData v-else></chartsNoData>
      </div>
    </div>
  </el-card>
</template>

<script>
  import diyDatePicker from '@/components/common/diyDatePicker'
  import popoverIcon from '@/components/common/popoverIcon'
  import chartsNoData from '@/components/common/chartsNoData'
  import overviewMixin from '@/views/index/components/mixins/overviewMixin.js'
  import { mapGetters } from 'vuex'

  export default {
    name: 'photovoltaicsCard',
    mixins: [overviewMixin],
    components: {
      diyDatePicker,
      chartsNoData,
      popoverIcon,
    },
    props: {
      cardTitle: {
        type: String,
        default: '',
      },
      cardType: {
        type: Number,
        default: 0,
      },
    },
    data() {
      return {
        // 提示文案
        titleTip: this.$t('nGTcyCjW_xVmGDZYq_Wfwpl'), //'统计当前电站下设备的数据',
        // 图表配置
        option: {},
        // 按钮列表
        btnList: {
          currentType: 1,
          currentTime: this.$dayjs().format('YYYY-MM-DD'),
          list: [
            {
              type: 1,
              label: this.$t('date_sunday_n_ser'), //'日',
              hidden: true,
            },
            {
              type: 2,
              label: this.$t('date_month_n_ser'), //'月',
              hidden: true,
            },
            {
              type: 3,
              label: this.$t('years_n_ser'), //'年',
              hidden: true,
            },
            {
              type: 4,
              label: this.$t('wjd_Overall_n_ser'), //'总',
              hidden: true,
            },
          ],
        },
        // 图表数据
        chartData: {
          ppvList: [],
          timeList: [],
        },
        // 柱子宽度
        barWidth: 12,
        // 系统产出
        energyData: {
          label: this.$t('SAQTBYbm_GjzKKDFz_qXKTl'), //'系统产出',
          value: 0,
          unit: 'kWh',
          tip: this.$t('kESoVbpL_EwkVlLsS_DInTW'), //'光伏产出，加上储能产出的能量',
        },
        //自发自用--电网取电
        energyList: [
          {
            isChart: true,
            percent: 0,
            label: this.$t('cdz_Spontaneous_use_n_ser'), //'自发自用',
            value: 0,
            unit: 'kWh',
            tip: this.$t('osWGTYNV_FJDXGpTh_YORlp'), //'负载消耗中，来自系统产出的能量',
            option: {},
          },
          {
            isChart: true,
            percent: 0,
            label: this.$t('pNeYnKSN_biHqajDt_BVZTf'), //'电网馈电',
            value: 0,
            unit: 'kWh',
            tip: this.$t('dvPAXDEv_RtjxUhWf_azhdv'), //'馈入到电网中的能量',
            option: {},
          },
        ],
      }
    },
    computed: {
      ...mapGetters({
        getPlantId: 'overview/getPlantId',
      }),
      allProgress() {
        let res = this.energyList.every((i) => i.value > 0)
        return res
      },
    },
    created() {
      this.getOptionData()
    },
    methods: {
      // 刷新
      onRefresh() {
        this.$baseEventBus.$emit('onRefresh', this.cardType)
      },
      // 缩小卡片
      handleSmall() {
        this.isShow = true
        this.$emit('handleClose')
      },
      // 按钮切换
      handleBtnChange({ type, time }) {
        this.btnList.currentType = type
        this.btnList.currentTime = time
        this.chartData = {
          ppvList: [],
          timeList: [],
        }
        // 设置状柱图宽度
        this.barWidth = type === 2 ? 12 : type === 3 ? 30 : 48
        this.getOptionData()
      },
      // 按参数请求
      async getOptionData() {
        try {
          const params = {
            type: this.btnList.currentType,
            time: this.btnList.currentTime,
            plantId: this.getPlantId,
            chartType: 'pvCardDetail',
            percentType: 'systemOutput',
          }
          const { res, result } = await this.getChartPercentData(params)
          if (+res.code === 200 && res.data) {
            this.btnList.currentType === 1 ? this.handleLine(res.data) : this.handleBar(res.data)
          }
          if (+result.code === 200 && result.data) {
            this.handleEcharts(result.data)
          }
        } catch (err) {
          console.warn(err)
        }
      },
      // 设置曲线
      handleLine(data) {
        // 数据处理
        Object.keys(data)?.forEach((i) => {
          this.chartData.timeList.push(i)
          this.chartData.ppvList.push(data[i].ppv)
        })
        // 根据最大值转换单位、数值
        const { unit, result } = this.$utils.formatValueAndUnit({ ppvData: this.chartData.ppvList }, 'W')
        const { ppvData } = result
        // 图表左间距
        const xpadding = this.$utils.getPadding(ppvData)
        // 图表配置
        this.option = {
          grid: {
            x: xpadding,
            y: 56,
            x2: 20,
            y2: 120,
          },
          title: {
            text: unit,
            left: 10,
            top: 20,
            textStyle: {
              fontSize: 12,
              fontWeight: 'normal',
              color: 'rgba(0, 0, 0, 0.7)',
            },
          },
          legend: {
            icon: 'rect',
            itemWidth: 10, //图例图标的宽度
            itemHeight: 4, // 图例图标的高度
            itemGap: 30, //每项间距
            textStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: 'rgba(0, 0, 0, 0.7)',
            },
            padding: [8, 10],
            left: 'center',
            bottom: 40,
            borderColor: 'rgba(0, 0, 0, 0.1)',
            borderWidth: 1,
            borderRadius: 6,
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'line',
              lineStyle: {
                type: 'solid',
                color: 'rgba(0, 0, 0, 0.15)',
              },
            },
            formatter: (params) => {
              let tips = params[0]?.axisValue || ' '
              let time = this.btnList.currentTime
              let html = `<div class="chart-mark">`
              html += `<div class="tips">${time + ' ' + tips}</div>`
              params.forEach((item) => {
                if (String(item.value) == 'undefined' || item.value == null) {
                  item.value = '--'
                } else {
                  item.value = this.$utils.formatNumber(item.value, false, 1)
                }
                html += `<div class="items">
                  <span class="rect" style="background-color: ${item.color}"></span>
                  <span class="label">${item.seriesName}：</span>
                  <span class="value">${item.value}</span>
                  <span class="unit">${unit}</span></div>`
              })
              html += `</div>`
              return html
            },
            extraCssText: 'box-shadow: none', // 边框阴影是这里设置才生效的
            backgroundColor: 'transparent',
            borderColor: 'transparent',
            borderWidth: 0,
            padding: 0,
          },
          xAxis: {
            type: 'category',
            data: this.chartData.timeList,
            axisTick: false, //去掉刻度线
            axisLabel: {
              showMaxLabel: true,
              color: 'rgba(0, 0, 0, 0.7)',
              formatter(value) {
                const match = value.match(/^\d{2}:\d{2}/)
                return match ? match[0] : value
              },
            },
            axisLine: {
              lineStyle: {
                color: '#d6d8d9',
                type: 'solid',
              },
            },
          },
          yAxis: {
            type: 'value',
            axisTick: false, //隐藏刻度线
            splitLine: {
              show: true,
              lineStyle: {
                type: 'dashed',
                color: '#d6d8d9',
              },
            },
            axisLabel: {
              show: true, // 将刻度标签设置为不显示
            },
          },
          series: [
            {
              data: ppvData,
              type: 'line',
              smooth: true,
              name: this.$t('tmtBCpsl_TyVpKiuM_ZWHOP'), //'实时功率',
              label: {
                show: false,
                fontSize: 12,
              },
              areaStyle: {
                //前四个参数代表位置 左下右上
                color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(250, 173, 20, 0.12)' }, //从上往下的渐变
                  { offset: 1, color: 'rgba(250, 173, 20, 0)' },
                ]),
              },
              showSymbol: false,
              symbol: 'circle', // 将折线图的节点改为实心
              symbolSize: 6, // 改变节点大小
              itemStyle: {
                color: '#FAAD14', // 改变节点颜色
              },
            },
          ],
        }
      },
      // 设置柱状图
      handleBar(data) {
        // 数据处理
        Object.keys(data)?.forEach((i) => {
          this.chartData.timeList.push(i)
          this.chartData.ppvList.push(data[i])
        })
        // 根据最大值转换单位、数值
        const { unit, result } = this.$utils.formatValueAndUnit({ ppvArr: this.chartData.ppvList }, 'kWh')
        const { ppvArr } = result
        // 图表左间距
        const xpadding = this.$utils.getPadding(ppvArr)
        // 柱状图圆角弧度处理
        const radiusNum = this.btnList.currentType === 2 ? 2 : 4
        const ppvData = ppvArr?.map((item) => {
          if (item >= 0) {
            return {
              value: item,
              itemStyle: {
                borderRadius: [radiusNum, radiusNum, 0, 0],
              },
            }
          } else {
            return {
              value: item,
              itemStyle: {
                borderRadius: [0, 0, radiusNum, radiusNum],
              },
            }
          }
        })
        // 图表配置
        this.option = {
          grid: {
            x: xpadding,
            y: 56,
            x2: 20,
            y2: 120,
          },
          title: {
            text: unit,
            left: 10,
            top: 20,
            textStyle: {
              fontSize: 12,
              fontWeight: 'normal',
              color: 'rgba(0, 0, 0, 0.7)',
            },
          },
          legend: {
            icon: 'rect',
            itemWidth: 10, //图例图标的宽度
            itemHeight: 4, // 图例图标的高度
            itemGap: 30, //间距
            textStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: 'rgba(0, 0, 0, 0.7)',
            },
            padding: [8, 10],
            left: 'center',
            bottom: 40,
            borderColor: 'rgba(0, 0, 0, 0.1)',
            borderWidth: 1,
            borderRadius: 6,
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: {
              type: 'shadow',
              z: -1,
              shadowStyle: {
                color: '#D9DED4',
                opacity: 0.5,
              },
            },
            formatter: (params) => {
              let tips = params[0]?.axisValue || ' '
              let tipTime = tips < 10 ? `0${tips}` : tips
              let time = this.btnList.currentType === 4 ? tipTime : this.btnList.currentTime + '-' + tipTime
              let html = `<div class="chart-mark">`
              html += `<div class="tips">${time}</div>`
              params.forEach((item) => {
                if (String(item.value) == 'undefined' || item.value == null) {
                  item.value = '--'
                } else {
                  item.value = this.$utils.formatNumber(item.value, false, 1)
                }
                html += `<div class="items">
                  <span class="rect" style="background-color: ${item.color}"></span>
                  <span class="label">${item.seriesName}：</span>
                  <span class="value">${item.value}</span>
                  <span class="unit">${unit}</span></div>`
              })
              html += `</div>`
              return html
            },
            extraCssText: 'box-shadow: none', // 边框阴影是这里设置才生效的
            backgroundColor: 'transparent',
            borderColor: 'transparent',
            borderWidth: 0,
            padding: 0,
          },
          xAxis: {
            type: 'category',
            data: this.chartData.timeList,
            axisTick: false, //去掉刻度线
            splitLine: {
              show: false,
            },
            axisLine: {
              lineStyle: {
                color: '#d6d8d9',
                type: 'solid',
              },
            },
            axisLabel: {
              color: 'rgba(0, 0, 0, 0.7)',
            },
          },
          yAxis: {
            type: 'value',
            axisTick: false, //隐藏刻度线
            splitLine: {
              show: true,
              lineStyle: {
                type: 'dashed',
                color: '#d6d8d9',
              },
            },
            axisLabel: {
              show: true,
            },
          },
          series: [
            {
              type: 'bar',
              name: this.$t('fuqTqcrg_xLNVokcv_ZZISk'), //'光伏发电量',
              data: ppvData,
              barWidth: this.barWidth,
              itemStyle: {
                color: '#FAAD14',
              },
            },
          ],
        }
      },
      // 处理百分比
      handleEcharts(data) {
        this.energyData.value = Math.abs(data.systemOutEnergy)
        const selfData = Math.abs(data.selfEnergy)
        const gridData = Math.abs(data.gridEnergy)
        const totalEnergy = selfData + gridData
        const energyDetails = [
          { value: selfData, index: 0 },
          { value: gridData, index: 1 },
        ]

        this.energyList.forEach((item, index) => {
          const { value } = energyDetails[index]
          item.value = value
          item.percent = value === 0 || totalEnergy === 0 ? 0 : ((value / totalEnergy) * 100).toFixed(0)
          item.option = {
            title: {
              text: [`{a| ${item.percent}}{b| %}`],
              x: 'center',
              y: 'center',
              textStyle: {
                rich: {
                  //设置a 样式集
                  a: {
                    fontSize: 16,
                    fontWeight: 'bold',
                    color: 'rgba(0, 0, 0, 0.8)',
                  },
                  //设置b 样式集
                  b: {
                    fontSize: 12,
                    fontWeight: 'normal',
                    color: 'rgba(0, 0, 0, 0.5)',
                  },
                },
              },
            },
            series: [
              {
                type: 'pie',
                radius: ['70%', '100%'],
                clockwise: index === 0 ? false : true, //true: 顺时加载 false: 逆时加载
                startAngle: 90,
                // 关闭鼠标移入高亮
                emphasis: {
                  disabled: true,
                  focus: 'none',
                },
                data: [
                  {
                    hoverOffset: 1,
                    value: item.percent,
                    itemStyle: {
                      color: new this.$echarts.graphic.LinearGradient(1, 0, 0, 1, [
                        { offset: 0, color: index === 0 ? '#6FBA2C' : '#13C2C2' },
                        { offset: 1, color: index === 0 ? '#BADE9A' : '#87F1F1' },
                      ]),
                    },
                    label: {
                      show: false,
                    },
                  },
                  {
                    markArea: {
                      silent: true,
                    },
                    value: 100 - item.percent,
                    itemStyle: {
                      color: 'rgba(0, 0, 0, 0.08)',
                    },
                    label: {
                      show: false,
                    },
                  },
                ],
              },
              {
                type: 'pie',
                z: 2,
                clockwise: index === 0 ? true : false,
                radius: ['0%', '70%'],
                // 关闭鼠标移入高亮
                emphasis: {
                  disabled: true,
                  focus: 'none',
                },
                data: [
                  {
                    value: 1, //此处的值无所谓是多少
                    itemStyle: {
                      color: '#ffffff',
                      shadowColor: 'rgba(0, 0, 0, 0.3)', // 阴影颜色
                      shadowOffsetX: 0, // 阴影偏移
                      shadowOffsetY: 4, // 阴影偏移
                      shadowBlur: 10,
                    },
                  },
                ],
              },
            ],
          }
        })
      },
    },
  }
</script>

<style lang="scss" scoped>
  .card-container {
    position: relative;
    width: 100%;
    height: 100%;
    border: none;
    box-sizing: border-box;
    .card-header {
      width: 100%;
      height: 100%;
      align-items: center;
      .header-item {
        align-items: center;
        .header-title {
          font-weight: 500;
        }
      }
    }
    .card-content {
      width: 100%;
      height: 100%;
      overflow: hidden;
      .box-proportion {
        width: 100%;
        height: 180px;
        margin-bottom: 16px;
        border-radius: 6px;
        color: rgba(0, 0, 0, 0.7);
        font-size: 14px;
        font-weight: 500;
        line-height: 22px;
        border: 1px solid rgba(0, 0, 0, 0.12);
        box-sizing: border-box;
        & > div {
          flex-direction: column;
          position: relative;
          width: calc(100% / 3);
          height: 100%;
          padding: 20px;
          box-sizing: border-box;
        }
        .box-system {
          .value {
            font-size: 38px;
            font-weight: bold;
            line-height: 32px;
          }
        }
        .box-self-grid {
          .value {
            font-size: 24px;
            font-weight: bold;
            line-height: 32px;
          }
          &::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 0px;
            width: 0px;
            height: 32px;
            transform: translateX(0%) translateY(-50%);
            border: 1px solid rgba(0, 0, 0, 0.2);
          }
        }
      }
      .box-content {
        width: 100%;
        height: calc(100% - 248px);
        border-radius: 6px;
        border: 1px solid rgba(0, 0, 0, 0.12);
        box-sizing: border-box;
      }
    }
  }
</style>
