<!-- 电池 -->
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
      <div class="box-btn flex-flex-end mb-20">
        <diyDatePicker :btn-list="btnList" @handleBtnChange="handleBtnChange" />
      </div>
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
    name: 'batteryCard',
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
          chargePower: [],
          dischargePower: [],
          timeList: [],
        },
      }
    },
    computed: {
      ...mapGetters({
        getPlantId: 'overview/getPlantId',
      }),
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
          chargePower: [],
          dischargePower: [],
          timeList: [],
        }
        this.getOptionData()
      },
      // 按参数请求
      async getOptionData() {
        try {
          let params = {
            type: this.btnList.currentType,
            time: this.btnList.currentTime,
            plantId: this.getPlantId,
            chartType: 'batteryCardDetail',
            percentType: '',
          }
          const { res, result } = await this.getChartPercentData(params)
          if (+res.code === 200 && res.data) {
            this.btnList.currentType === 1 ? this.handleLine(res.data) : this.handleBar(res.data)
          }
        } catch (err) {
          console.warn(err)
        }
      },
      // 设置双曲线
      handleLine(data) {
        // 数据处理
        Object.keys(data)?.forEach((i) => {
          this.chartData.timeList.push(i)
          this.chartData.chargePower.push(data[i].chargePower)
          this.chartData.dischargePower.push(data[i].dischargePower)
        })
        // 根据最大值转换单位、数值
        const { chargePower, dischargePower } = this.chartData
        const { unit, result } = this.$utils.formatValueAndUnit({ chargePowerData: chargePower, dischargePowerData: dischargePower }, 'W')
        const { chargePowerData, dischargePowerData } = result
        // 图表左间距
        let yData = [...chargePowerData, ...dischargePowerData]
        const xpadding1 = this.$utils.getPadding(yData)
        // 图表配置
        this.option = {
          grid: {
            x: xpadding1,
            y: 36,
            x2: 20,
            y2: 200,
          },
          title: {
            text: unit,
            left: 5,
            top: 5,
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
            bottom: 120,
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
          yAxis: {
            type: 'value',
            axisTick: false,
            splitLine: {
              show: true,
              lineStyle: {
                type: 'dashed',
                color: '#d6d8d9',
              },
            },
            axisLabel: {
              formatter(value) {
                return `${value}`
              },
            },
          },
          series: [
            {
              type: 'line',
              name: this.$t('charge_power_rate'), // 充电功率
              data: chargePowerData,
              smooth: true,
              areaStyle: {
                color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(105, 192, 255, 0.12)' }, //从上往下的渐变
                  { offset: 1, color: 'rgba(105, 192, 255, 0)' },
                ]),
              },
              showSymbol: false,
              symbol: 'circle', // 将折线图的节点改为实心
              symbolSize: 6, // 改变节点大小
              itemStyle: {
                color: '#69C0FF', // 改变节点颜色
              },
            },
            {
              type: 'line',
              name: this.$t('discharge_power_rate_n_ser'), // 放电功率
              data: dischargePowerData,
              smooth: true,
              areaStyle: {
                color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                  { offset: 0, color: 'rgba(255, 214, 102, 0.12)' }, //从上往下的渐变
                  { offset: 1, color: 'rgba(255, 214, 102, 0)' },
                ]),
              },
              showSymbol: false,
              symbol: 'circle', // 将折线图的节点改为实心
              symbolSize: 6, // 改变节点大小
              itemStyle: {
                color: '#FFD666', // 改变节点颜色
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
          this.chartData.chargePower.push(data[i][0])
          this.chartData.dischargePower.push(data[i][1])
        })
        // 根据最大值转换单位、数值
        const { chargePower, dischargePower } = this.chartData
        const { unit, result } = this.$utils.formatValueAndUnit({ chargePowerArr: chargePower, dischargePowerArr: dischargePower }, 'kWh')
        const { chargePowerArr, dischargePowerArr } = result
        // 柱状图圆角弧度处理
        const chargePowerData = chargePowerArr?.map((item) => {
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
        const dischargePowerData = dischargePowerArr?.map((item) => {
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
        // 图表左间距
        let yData = [...chargePowerArr, ...dischargePowerArr]
        const xpadding = this.$utils.getPadding(yData)
        // 图表配置
        this.option = {
          grid: {
            x: xpadding,
            y: 36,
            x2: 20,
            y2: 200,
          },
          title: {
            text: unit,
            left: 5,
            top: 5,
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
            bottom: 120,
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
          series: [
            {
              type: 'bar',
              name: this.$t('cdz_Charge_n_ser'), // 充电量
              data: chargePowerData,
              barWidth: 8,
              barGap: '30%',
              itemStyle: {
                color: '#40a9ff',
              },
            },
            {
              type: 'bar',
              name: this.$t('wjd_Discharge_amount_n_ser'), // 放电量
              barWidth: 8,
              barGap: '30%',
              data: dischargePowerData,
              itemStyle: {
                color: '#597EF7',
              },
            },
          ],
        }
      },
      // 处理Echarts盒子大小变化
      handleResize({ width, height }) {
        this.$refs.chart.resize(width, height)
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
      .box-content {
        width: 100%;
        height: calc(100% - 52px);
      }
    }
    .overflow-auto {
      overflow: auto !important;
    }
  }
</style>
