<!-- 光伏收益 -->
<template>
  <el-card class="card-container" shadow="never">
    <div class="card-header flex-space-between" slot="header">
      <!-- 设备title/提示 -->
      <div class="header-item flex-center">
        <span class="header-title">{{ cardTitle }}</span>
      </div>
      <!-- 刷新/退出图标 -->
      <div class="header-item flex-center">
        <svg class="iconpark-icon icon-scale" @click="onRefresh"><use href="#shuaxin"></use></svg>
        <svg class="iconpark-icon icon-scale ml-20" @click="handleSmall"><use href="#guanbi"></use></svg>
      </div>
    </div>
    <div class="card-content">
      <div class="box-btn flex-space-between mb-20">
        <div>
          <!-- <span class="label">{{ chartData.label }}：</span>
          <span class="value">{{ this.$utils.formatNumber(chartData.value, false, 2) }}</span>
          <span class="unit">{{ chartData.unit }}</span> -->
        </div>
        <diyDatePicker :btn-list="btnList" @handleBtnChange="handleBtnChange" />
      </div>
      <div class="box-content">
        <vab-chart ref="chart" autoresize class="box-echarts" :option="option" v-if="chartData.incomeList.length > 0" />
        <chartsNoData v-else></chartsNoData>
      </div>
    </div>
  </el-card>
</template>

<script>
  import diyDatePicker from '@/components/common/diyDatePicker'
  import chartsNoData from '@/components/common/chartsNoData'
  import { inComeCard } from '@/api/overview.js'
  import { mapGetters } from 'vuex'

  export default {
    name: 'incomeCard',
    components: {
      diyDatePicker,
      chartsNoData,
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
      hasStorageInCome: {
        type: Boolean,
        default: false,
      },
      incomeUnit: {
        type: String,
        default: '¥',
      },
    },
    data() {
      return {
        // 图表数据
        option: {},
        // 按钮列表
        btnList: {
          currentType: 2,
          currentTime: this.$dayjs().format('YYYY-MM'),
          list: [
            {
              type: 1,
              label: this.$t('date_sunday_n_ser'), //'日',
              hidden: false,
            },
            {
              type: 2,
              label: this.$t('date_month_n_ser'), //'月',
              hidden: false,
            },
            {
              type: 3,
              label: this.$t('years_n_ser'), //'年',
              hidden: false,
            },
            {
              type: 4,
              label: this.$t('wjd_Overall_n_ser'), //'总',
              hidden: false,
            },
          ],
        },
        // 收益数据
        chartData: {
          label: this.$t('mesztLns_dMrbBtNd_uYTLI'), //'累计光伏收益',
          value: 0,
          unit: '¥',
          incomeList: [],
          timeList: [],
          storageList: [],
        },
      }
    },
    computed: {
      ...mapGetters({
        getPlantId: 'overview/getPlantId',
      }),
    },
    created() {
      this.getIncomeData()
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
          ...this.chartData,
          incomeList: [],
          timeList: [],
          storageList: [],
          value: 0,
        }
        this.getIncomeData()
      },
      // 获取光伏收益
      async getIncomeData() {
        try {
          const time = this.btnList.currentTime.split('-')
          const res = await inComeCard({
            plantId: this.getPlantId,
            month: Number(time[1]),
            year: Number(time[0]),
          })
          if (res.code === 200 && res.data) {
            this.handleBar(res.data)
          }
        } catch (error) {
          console.warn(error)
        }
      },
      // 设置柱状图
      handleBar(data) {
        // 数据处理
        Object.keys(data[0])?.forEach((i) => {
          this.chartData.timeList.push(i)
          this.chartData.incomeList.push(Number(data[0][i]))
          this.chartData.storageList.push(Number(data[1][i]) + Number(data[2][i]))
        })
        // 累计光伏收益
        this.chartData.value = this.chartData.incomeList?.reduce((pre, cur, ind, arr) => {
          return pre + cur
        }, 0)
        // 图表左间距
        const xpadding = this.$utils.getPadding([...this.chartData.incomeList, ...this.chartData.storageList])
        // 柱状图圆角弧度处理
        const incomeData = this.chartData.incomeList?.map((item) => {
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
        const storageData = this.chartData.storageList?.map((item) => {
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
        const dataMap = {
          incomeArr: incomeData,
          storageArr: storageData,
        }
        // TODO:未开启智能调度，只展示光伏收益
        if (!this.hasStorageInCome) {
          delete dataMap.storageArr
        }
        const seriesData = [] // 图表数据
        const legendData = [] // 图例数据
        const colorData = ['#21C478', '#FAAD14'] // 颜色数据
        const seriesArr = {
          incomeArr: this.$t('aWDujPZs_SURapbYj_ENcZf'), // 光伏收益
          storageArr: this.$t('NygkzlBn_wxSlsGOD_RoOXN'), // 储能收益
        }
        const leftData = {
          1: [45, 45],
          2: [40, 50],
        }
        // 动态加载柱状图
        Object.keys(dataMap).forEach((item, ind) => {
          if (seriesArr[item] && dataMap[item].length > 0) {
            seriesData.push({
              type: 'bar',
              name: seriesArr[item],
              data: dataMap[item],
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
          item.barWidth = seriesData.length > 1 ? 12 : 30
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
            left: `${leftData[seriesData.length][index]}%`,
            bottom: 120,
            borderColor: 'rgba(0, 0, 0, 0.1)',
            borderWidth: 1,
            borderRadius: 6,
          })
        })
        // 图表配置
        this.option = {
          grid: {
            x: xpadding,
            y: 36,
            x2: 20,
            y2: 200,
          },
          title: {
            text: this.incomeUnit,
            left: 20,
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
              let time = this.btnList.currentTime + '-' + tipTime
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
                  <span class="unit">${this.incomeUnit}</span></div>`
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
            axisTick: false, //去掉刻度线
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
      .box-btn {
        align-items: center;
        font-size: 14px;
        color: rgba(0, 0, 0, 0.9);
        .value {
          margin-right: 5px;
          font-size: 16px;
          font-weight: bold;
        }
        .unit {
          font-weight: bold;
          font-size: 12px;
        }
      }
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
