<template>
  <div class="chart-box">
    <vab-chart autoresize :option="option" />
  </div>
</template>

<script>
  import overviewMixin from '@/views/index/components/mixins/overviewMixin.js'

  export default {
    name: 'compareChart',
    mixins: [overviewMixin],
    props: {
      chartData: Object,
      chartTime: String,
      isYear: Boolean,
      isHour: Boolean,
    },
    data() {
      return {
        // 图表数据
        option: {},
        currentTime: '',
      }
    },
    watch: {
      chartData: {
        handler(newVal) {
          this.chartSetOption()
        },
        deep: true,
      },
      chartTime: {
        handler(newVal) {
          if (!newVal) return
          this.currentTime = newVal
        },
        immediate: true,
      },
    },
    mounted() {
      this.$nextTick(() => {
        this.chartSetOption()
      })
    },
    methods: {
      chartSetOption() {
        let oData = this.$utils.deepCopy(this.chartData.yAxisData)
        this.allUnit = [] //所有单位（去重）
        let Y1DataArr = [] //Y轴数据
        let seriesData = [] //图表数据
        let keyUnit = {} //每一个图例项对应单位
        let axisPointerData = {} //tooltip axisPointer配置

        //获取所有数据的单位
        oData.length &&
          oData.forEach((ele) => {
            if (ele.value) {
              keyUnit[ele.alias + `(${ele.name})`] = ele.unit
              if (this.allUnit.indexOf(ele.unit) == -1) {
                this.allUnit.push(ele.unit)
              }
            }
          })
        //依据单位确认位置index，并取余加自定义颜色
        let newData = oData.map((item, index) => {
          return {
            ...item,
            index: this.allUnit.indexOf(item.unit),
            color: this.colorArr[index % 10] || '#1890ff',
          }
        })
        //根据index进行数据push
        newData.length &&
          newData.forEach((item, i) => {
            Y1DataArr.push(...item.value)
            if (this.chartData.isLine) {
              axisPointerData = {
                type: 'line',
                lineStyle: {
                  type: 'solid',
                  color: 'rgba(0, 0, 0, 0.15)',
                },
              }
              seriesData.push({
                type: 'line',
                name: item.alias + `(${item.name})`,
                data: item.value,
                label: {
                  show: false,
                },
                smooth: true,
                areaStyle: {
                  color: new this.$echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    //从上往下的渐变
                    { offset: 0, color: this.getLightColor(item.color, 0.12) },
                    { offset: 1, color: this.getLightColor(item.color, 0.0) },
                  ]),
                },
                showSymbol: false,
                symbol: 'circle', // 将折线图的节点改为实心
                symbolSize: 6, // 改变节点大小
                itemStyle: {
                  color: item.color, // 改变节点颜色
                },
              })
            } else {
              axisPointerData = {
                type: 'shadow',
                z: -1,
                shadowStyle: {
                  color: '#D9DED4',
                  opacity: 0.5,
                },
              }
              const barData = item.value.map((item) => {
                if (item >= 0) {
                  return {
                    value: item,
                    itemStyle: {
                      borderRadius: [2, 2, 0, 0],
                    },
                  }
                } else {
                  return {
                    value: item,
                    itemStyle: {
                      borderRadius: [0, 0, 2, 2],
                    },
                  }
                }
              })
              seriesData.push({
                type: 'bar',
                name: item.alias + `(${item.name})`,
                data: barData,
                barMaxWidth: 8,
                barGap: '1',
                itemStyle: {
                  color: item.color,
                },
              })
            }
          })

        const xpadding = this.$utils.getPadding(Y1DataArr)

        this.option = {
          grid: {
            x: xpadding,
            y: 36,
            x2: 20,
            y2: 70,
          },
          title: {
            text: this.allUnit[0],
            left: 5,
            top: 5,
            textStyle: {
              fontSize: 12,
              fontWeight: 'normal',
              color: 'rgba(0, 0, 0, 0.7)',
            },
          },
          legend: {
            data: this.handleLegend(seriesData),
            itemWidth: 10, //图例图标的宽度
            itemHeight: 4, //图例图标的高度
            icon: 'rect',
            type: 'scroll',
            orient: 'horizontal', //水平滚动
            pageIconColor: '#e4e7ed',
            pageIconInactiveColor: '#b8bcc7',
            pageTextStyle: {
              color: '#b8bcc7',
            },
            itemGap: 20, //每项间距
            textStyle: {
              fontSize: 14,
              fontWeight: 'bold',
              color: 'rgba(0, 0, 0, 0.7)',
            },
            padding: [8, 10],
            bottom: 0,
            borderColor: 'rgba(0, 0, 0, 0.1)',
            borderWidth: 1,
            borderRadius: 6,
          },
          tooltip: {
            trigger: 'axis',
            axisPointer: axisPointerData,
            formatter: (params) => {
              let tips = params[0]?.axisValue || ' '
              let tipTime = tips < 10 ? `0${tips}` : tips
              let time = ''
              if (this.isHour) {
                time = this.currentTime + ' ' + tipTime
              } else {
                time = this.isYear ? tipTime : this.currentTime + '-' + tipTime
              }
              let html = `<div class="chart-mark">`
              html += `<div class="tips">${time}</div>`
              params.forEach((item) => {
                if (String(item.value) == 'undefined' || item.value == null) {
                  item.value = '--'
                } else {
                  item.value = this.$utils.formatNumber(item.value, false, 1)
                }
                let unit = keyUnit[item.seriesName]
                if (String(unit) == 'undefined') {
                  unit = ''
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
            data: this.chartData.xAxisData,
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
            axisTick: {
              show: false, // 隐藏刻度
            },
          },
          series: seriesData,
        }
      },
      // 处理legend
      handleLegend(arr) {
        return arr.map((i) => i.name)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .chart-box {
    width: 100%;
    height: 100%;
  }
</style>
