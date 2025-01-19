<!-- 负载消耗 -->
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
        <vab-chart ref="chart" autoresize class="box-echarts" :option="option" v-if="chartData.timeList.length > 0" />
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
    name: 'payLoadCard',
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
          chargePile: [],
          groboost: [],
          otherPayLoad: [],
          timeList: [],
        },
        // 动态加载负载设备类型
        seriesEnums: {
          chargePile: this.$t('cdp_Charging_pile_n_ser'), // 充电桩
          groboost: 'groboost', // groboost
          otherPayLoad: this.$t('batch_other_n_ser'), // 其他
        },
        // 图例left边距
        leftEnums: {
          1: [45, 45, 45],
          2: [40, 50, 50],
          3: [37, 45, 55],
        },
        // 负载消耗
        energyData: {
          label: this.$t('jDlGCvRL_hEwZqHBk_yNgGj'), //'负载消耗',
          value: 0,
          unit: 'kWh',
          tip: this.$t('rIRodnfV_sWcRyXqp_RUGpw'), //'负载消耗掉的能量，包含系统产出的能量，加上电网侧供给的能量',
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
            label: this.$t('wjd_Imported_From_Grid_n_ser'), //'电网取电',
            value: 0,
            unit: 'kWh',
            tip: this.$t('SzeMGYUo_FMMLimbY_sOgFC'), //'从电网获取的能量',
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
          chargePile: [],
          groboost: [],
          otherPayLoad: [],
          timeList: [],
        }
        this.getOptionData()
      },
      // 按参数请求
      async getOptionData() {
        try {
          const params = {
            type: this.btnList.currentType,
            time: this.btnList.currentTime,
            plantId: this.getPlantId,
            chartType: 'payLodCardDetail',
            percentType: 'payLoadConsumptionPercentage',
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
      // 设置双曲线
      handleLine(data) {
        // 数据处理
        Object.keys(data)?.forEach((i) => {
          data[i].chargePile && this.chartData.chargePile.push(data[i].chargePile)
          data[i].groboost && this.chartData.groboost.push(data[i].groboost)
          data[i].otherPayLoad && this.chartData.otherPayLoad.push(data[i].otherPayLoad)
          i && this.chartData.timeList.push(i)
        })
        // 根据最大值转换单位、数值
        const { chargePile, groboost, otherPayLoad } = this.chartData
        const { unit, result } = this.$utils.formatValueAndUnit(
          { chargePileData: chargePile, groboostData: groboost, otherPayLoadData: otherPayLoad },
          'W'
        )
        const { chargePileData, groboostData, otherPayLoadData } = result
        // 图表左间距
        let yData = [...chargePileData, ...groboostData, ...otherPayLoadData]
        const xpadding1 = this.$utils.getPadding(yData)

        this.chartData = {
          chargePile: chargePileData,
          groboost: groboostData,
          otherPayLoad: otherPayLoadData,
          timeList: this.chartData.timeList,
        }
        let seriesData = [] //图表数据
        let legendData = [] //图例数据
        let colorData = ['#00A6FF', '#FF9B4B', '#999999'] //颜色数据
        // 动态加载曲线
        Object.keys(this.chartData).forEach((item, index) => {
          if (this.seriesEnums[item] && this.chartData[item].length > 0) {
            seriesData.push({
              type: 'line',
              name: this.seriesEnums[item],
              data: this.chartData[item],
              smooth: true,
              areaStyle: {
                color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: this.getLightColor(colorData[index], 0.2) },
                  { offset: 1, color: this.getLightColor(colorData[index], 0.0) },
                ]),
              },
              showSymbol: false,
              symbol: 'circle', // 将折线图的节点改为实心
              symbolSize: 6, // 改变节点大小
              itemStyle: {
                color: colorData[index], // 改变节点颜色
              },
            })
          }
        })
        // 动态加载图例
        seriesData.forEach((item, index) => {
          if (seriesData.length === 1) {
            ;(item.name = this.$t('hhx_Power_of_Load_n_ser')), //'负载功率'
              (item.areaStyle = {
                color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: this.getLightColor('#FA8C16', 0.2) },
                  { offset: 1, color: this.getLightColor('#FA8C16', 0.0) },
                ]),
              })
            item.itemStyle = {
              color: '#FA8C16', // 改变节点颜色
            }
          }
          legendData.push({
            data: [item.name],
            icon: 'rect',
            itemWidth: 10,
            itemHeight: 4,
            textStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: 'rgba(0, 0, 0, 0.7)',
            },
            padding: [8, 10],
            left: `${this.leftEnums[seriesData.length][index]}%`,
            bottom: 40,
            borderColor: 'rgba(0, 0, 0, 0.1)',
            borderWidth: 1,
            borderRadius: 6,
          })
        })
        // 图表参数
        this.option = {
          grid: {
            x: xpadding1,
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
                    <span class="value">${this.$utils.formatNumber(item.value, false, 1)}</span>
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
          yAxis: [
            {
              type: 'value',
              axisTick: false,
              splitLine: {
                show: true,
                lineStyle: {
                  type: 'dashed',
                  color: 'rgba(0, 0, 0, 0.12)',
                },
              },
              axisLabel: {
                formatter(value) {
                  return `${value}`
                },
              },
            },
          ],
          series: seriesData,
        }
      },
      // 设置柱状图
      handleBar(data) {
        // 数据处理
        Object.keys(data)?.forEach((i) => {
          data[i].chargePile && this.chartData.chargePile.push(data[i].chargePile)
          data[i].groboost && this.chartData.groboost.push(data[i].groboost)
          data[i] && this.chartData.otherPayLoad.push(data[i])
          i && this.chartData.timeList.push(i)
        })
        // 根据最大值转换单位、数值
        const { chargePile, groboost, otherPayLoad } = this.chartData
        const { unit, result } = this.$utils.formatValueAndUnit(
          { chargePileData: chargePile, groboostData: groboost, otherPayLoadData: otherPayLoad },
          'kWh'
        )
        const { chargePileData, groboostData, otherPayLoadData } = result
        // 图表左间距
        let yData = [...chargePileData, ...groboostData, ...otherPayLoadData]
        const xpadding = this.$utils.getPadding(yData)
        // 处理柱子顶部圆角弧度
        const chargePileArr = chargePileData?.map((item) => {
          if (item >= 0) {
            return {
              value: item,
              itemStyle: {
                borderRadius: [4, 4, 0, 0],
              },
            }
          } else {
            return {
              value: item,
              itemStyle: {
                borderRadius: [0, 0, 4, 4],
              },
            }
          }
        })
        const groboostArr = groboostData?.map((item) => {
          if (item >= 0) {
            return {
              value: item,
              itemStyle: {
                borderRadius: [4, 4, 0, 0],
              },
            }
          } else {
            return {
              value: item,
              itemStyle: {
                borderRadius: [0, 0, 4, 4],
              },
            }
          }
        })
        const otherPayLoadArr = otherPayLoadData?.map((item) => {
          if (item >= 0) {
            return {
              value: item,
              itemStyle: {
                borderRadius: [4, 4, 0, 0],
              },
            }
          } else {
            return {
              value: item,
              itemStyle: {
                borderRadius: [0, 0, 4, 4],
              },
            }
          }
        })

        this.chartData = {
          chargePile: chargePileArr,
          groboost: groboostArr,
          otherPayLoad: otherPayLoadArr,
          timeList: this.chartData.timeList,
        }
        let seriesData = [] //图表数据
        let legendData = [] //图例数据
        let colorData = ['#00A6FF', '#FF9B4B', '#999999'] //颜色数据
        // 动态加载负载设备类型
        let seriesArr = {
          chargePile: this.$t('cdp_Charging_pile_n_ser'), // 充电桩
          groboost: 'groboost', // groboost
          otherPayLoad: this.$t('batch_other_n_ser'), // 其他
        }
        // 动态加载柱状图
        Object.keys(this.chartData).forEach((item, ind) => {
          if (seriesArr[item] && this.chartData[item].length > 0) {
            seriesData.push({
              type: 'bar',
              name: seriesArr[item],
              data: this.chartData[item],
              barWidth: 8,
              barGap: '30%',
              itemStyle: {
                color: colorData[ind],
              },
            })
          }
        })
        // 动态加载图例
        seriesData.forEach((item, index) => {
          // 柱子宽度
          item.barWidth = seriesData.length > 2 ? 8 : 12
          if (seriesData.length === 1) {
            ;(item.name = this.$t('jDlGCvRL_hEwZqHBk_yNgGj')), //'负载消耗'
              (item.itemStyle = {
                color: '#FA8C16', // 改变节点颜色
              })
          }
          legendData.push({
            data: [item.name],
            icon: 'rect',
            itemWidth: 10, //图例图标的宽度
            itemHeight: 4, // 图例图标的高度
            textStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: 'rgba(0, 0, 0, 0.7)',
            },
            padding: [8, 10],
            left: `${this.leftEnums[seriesData.length][index]}%`,
            bottom: 40,
            borderColor: 'rgba(0, 0, 0, 0.1)',
            borderWidth: 1,
            borderRadius: 6,
          })
        })
        // 图表参数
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
            axisTick: false, // 去掉刻度线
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
            axisTick: false, // 去掉刻度线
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
          series: seriesData,
        }
      },
      // 处理百分比数据
      handleEcharts(data) {
        this.energyData.value = Math.abs(data.payLoadConsumption)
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
                      // color: index === 0 ? '#6A89F7' : '#FAAD14',
                      color: new this.$echarts.graphic.LinearGradient(1, 0, 0, 1, [
                        { offset: 0, color: index === 0 ? '#6A89F7' : '#FAAD14' },
                        { offset: 1, color: index === 0 ? '#BDCBFA' : '#FFD279' },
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
        box-sizing: border-box;
        color: rgba(0, 0, 0, 0.7);
        font-size: 14px;
        font-weight: 500;
        line-height: 22px;
        border: 1px solid rgba(0, 0, 0, 0.12);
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
