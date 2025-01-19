import {
  pvCardDetailTotal,
  pvCardDetailDay,
  pvCardDetailMonth,
  pvCardDetailYear,
  systemOutputPercentageTotal,
  systemOutputPercentageDay,
  systemOutputPercentageMonth,
  systemOutputPercentageYear,
  batteryCardDetailTotal,
  batteryCardDetailDay,
  batteryCardDetailMonth,
  batteryCardDetailYear,
  payLodCardDetailTotal,
  payLodCardDetailDay,
  payLodCardDetailMonth,
  payLodCardDetailYear,
  payLoadConsumptionPercentageTotal,
  payLoadConsumptionPercentageDay,
  payLoadConsumptionPercentageMonth,
  payLoadConsumptionPercentageYear,
  gridCardDetailTotal,
  gridCardDetailDay,
  gridCardDetailMonth,
  gridCardDetailYear,
} from '@/api/overview.js'

export default {
  data() {
    return {
      colorArr: [
        '#1890ff',
        '#13C2C2',
        '#FFA940',
        '#B37FEB',
        '#597EF7',
        '#69C0FF',
        '#40A9FF',
        '#08979C',
        '#50941C',
        '#7CB305',
        '#FFD666',
        '#FA8C16',
        '#F53F3F',
      ],
      modelHeight: 739,
      chartOption: {
        grid: {
          x: 20,
          y: 56,
          x2: 20,
          y2: 120,
        },
        title: {
          text: '',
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
          data: [],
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
            data: [],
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
    }
  },
  methods: {
    // 获取模型区域高度
    getMaxHeight({ width, height }) {
      this.modelHeight = height
    },
    // Echarts 双Y轴，Y轴数据处理
    handleInterval(yData1, yData2) {
      // 1. 找出最大值 和 最小值
      let max1 = Math.max.apply(null, yData1)
      let max2 = Math.max.apply(null, yData2)
      let min1 = Math.min.apply(null, yData1)
      let min2 = Math.min.apply(null, yData2)
      if (max1 == 0 || max1 == -Infinity || max1 == Infinity) {
        max1 = 1
      }
      if (max2 <= 0 || max2 == -Infinity || max2 == Infinity) {
        max2 = 1
      }
      if (min1 == -Infinity || min1 == Infinity) {
        min1 = 0
      }
      if (min2 == -Infinity || min2 == Infinity) {
        min2 = 0
      }

      let rowNum = 10 //理想分行数
      /*极值比例*/
      let rat1 = min1 / max1
      let rat2 = min2 / max2
      if (isNaN(rat1)) {
        rat1 = 1
      }
      if (isNaN(rat2)) {
        rat2 = 1
      }

      // /*比例大小对比*/
      const ratState = rat1 > rat2
      /*设置极小值*/
      if (ratState) {
        min1 = rat2 * max1
      } else {
        min2 = rat1 * max2
      }

      //行高取整
      let inter1 = Math.ceil((max1 - min1) / rowNum)
      let inter2 = Math.ceil((max2 - min2) / rowNum)
      if (inter1 === 0) {
        inter1 = 1
      }
      if (inter2 === 0) {
        inter2 = 1
      }
      // /*对极值微调*/
      //2. 最大值: 向上取整
      let newMax1 = Math.ceil(max1 / inter1) * inter1
      let newMax2 = Math.ceil(max2 / inter2) * inter2
      // 3. 最小值: 向下取整
      let newMin1 = Math.floor(min1 / inter1) * inter1
      let newMin2 = Math.floor(min2 / inter2) * inter2

      //两轴行数是否相等
      const max1RowNum = Math.abs(parseInt(newMax1 / inter1)) //最大值1到0的行数
      const min1RowNum = Math.abs(parseInt(newMin1 / inter1)) //最小值1到0的行数
      const max2RowNum = Math.abs(parseInt(newMax2 / inter2)) //最大值2到0的行数
      const min2RowNum = Math.abs(parseInt(newMin2 / inter2)) //最小值2到0的行数
      let plusNum = 0
      //行数不相等，加上对应行数差值
      if (max1RowNum > max2RowNum) {
        plusNum = (max1RowNum - max2RowNum) * inter2
        newMax2 = newMax2 + plusNum
      }
      if (max1RowNum < max2RowNum) {
        plusNum = (max2RowNum - max1RowNum) * inter1
        newMax1 = newMax1 + plusNum
      }
      if (min1RowNum > min2RowNum) {
        plusNum = (min1RowNum - min2RowNum) * inter2
        newMin2 = newMin2 - plusNum
      }
      if (min1RowNum < min2RowNum) {
        plusNum = (min2RowNum - min1RowNum) * inter1
        newMin1 = newMin1 - plusNum
      }
      if (isNaN(newMax1)) {
        newMax1 = 1
      }
      if (isNaN(newMax2)) {
        newMax2 = 1
      }
      if (isNaN(newMin1)) {
        newMin1 = 0
      }
      if (isNaN(newMin2)) {
        newMin2 = 0
      }
      // 当数据都为0时，设置坐标轴分割间隔
      if (newMax1 === 1 && newMin1 === 0 && newMax2 === 1 && newMin2 === 0) {
        inter1 = 0.2
        inter2 = 0.2
      }

      return {
        inter1,
        inter2,
        newMin1,
        newMin2,
        newMax1,
        newMax2,
      }
    },
    // 随机颜色设置
    randomRgb() {
      let R = Math.floor(Math.random() * 255)
      let G = Math.floor(Math.random() * 255)
      let B = Math.floor(Math.random() * 255)
      return 'rgb(' + R + ',' + G + ',' + B + ')'
    },
    /**
     * @description hex颜色转rgb颜色
     * @param {String} str 颜色值字符串
     * @returns {String} 返回处理后的颜色值
     */
    hexToRgb(str) {
      let hexs = ''
      let reg = /^\#?[0-9A-Fa-f]{6}$/
      if (!reg.test(str)) return this.$baseMessage(this.$t('kGDJXeCO_GOHZayJm_BdEmQ'), 'warning')//'输入错误的hex'
      str = str.replace('#', '')
      hexs = str.match(/../g)
      for (let i = 0; i < 3; i++) hexs[i] = parseInt(hexs[i], 16)
      return hexs
    },
    /**
     * @description rgb颜色转Hex颜色
     * @param {*} r 代表红色
     * @param {*} g 代表绿色
     * @param {*} b 代表蓝色
     * @returns {String} 返回处理后的颜色值
     */
    rgbToHex(r, g, b) {
      let reg = /^\d{1,3}$/
      if (!reg.test(r) || !reg.test(g) || !reg.test(b)) return this.$baseMessage(this.$t('FnWIbMOV_YVlSzlEt_MTKUf'), 'warning')//'输入错误的rgb颜色值'
      let hexs = [r.toString(16), g.toString(16), b.toString(16)]
      for (let i = 0; i < 3; i++) if (hexs[i].length == 1) hexs[i] = `0${hexs[i]}`
      return `#${hexs.join('')}`
    },
    /**
     * @description 加深颜色值
     * @param {String} color 颜色值字符串
     * @param {Number} level 加深的程度，限0-1之间
     * @returns {String} 返回处理后的颜色值
     */
    getDarkColor(color, level) {
      let reg = /^\#?[0-9A-Fa-f]{6}$/
      color = color || '#1890ff';
      if (!reg.test(color)) return this.$baseMessage(this.$t('LYOoBxgJ_KjheIQTw_HjxOH'), 'warning')//'输入错误的hex颜色值'
      let rgb = this.hexToRgb(color)
      return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${level})`
    },
    /**
     * @description 变浅颜色值
     * @param {String} color 颜色值字符串
     * @param {Number} level 加深的程度，限0-1之间
     * @returns {String} 返回处理后的颜色值
     */
    getLightColor(color, level) {
      let reg = /^\#?[0-9A-Fa-f]{6}$/
      color = color || '#1890ff';
      if (!reg.test(color)){        
        return this.$baseMessage(this.$t('LYOoBxgJ_KjheIQTw_HjxOH'), 'warning')//'输入错误的hex颜色值'
      } 
      let rgb = this.hexToRgb(color)
      return `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${level})`
    },
    /**
     * 获取图表、百分比数据
     * @param {object} data 请求API参数
     * @param {string} data.type - 数据类型，1：日 2：月 3：年 4：总
     * @param {string} data.time - 时间
     * @param {string} data.plantId - 电站id
     * @param {string} data.chartType - 图表类型
     * @param {string} data.percentType - 百分比类型
     */
    async getChartPercentData(data) {
      const interfaceArr = {
        // 光伏
        pvCardDetail: {
          1: pvCardDetailDay,
          2: pvCardDetailMonth,
          3: pvCardDetailYear,
          4: pvCardDetailTotal,
        },
        // 系统产出
        systemOutput: {
          1: systemOutputPercentageDay,
          2: systemOutputPercentageMonth,
          3: systemOutputPercentageYear,
          4: systemOutputPercentageTotal,
        },
        // 电池
        batteryCardDetail: {
          1: batteryCardDetailDay,
          2: batteryCardDetailMonth,
          3: batteryCardDetailYear,
          4: batteryCardDetailTotal,
        },
        // 负载消耗
        payLodCardDetail: {
          1: payLodCardDetailDay,
          2: payLodCardDetailMonth,
          3: payLodCardDetailYear,
          4: payLodCardDetailTotal,
        },
        payLoadConsumptionPercentage: {
          1: payLoadConsumptionPercentageDay,
          2: payLoadConsumptionPercentageMonth,
          3: payLoadConsumptionPercentageYear,
          4: payLoadConsumptionPercentageTotal,
        },
        // 电网
        gridCardDetail: {
          1: gridCardDetailDay,
          2: gridCardDetailMonth,
          3: gridCardDetailYear,
          4: gridCardDetailTotal,
        },
      };

      const getParams = (type, time, plantId) => {
        let params = { plantId };
        if (type === 1) {
          params.startTime = this.$dayjs(time).format('YYYY-MM-DD HH:mm:ss');
          params.endTime = this.$dayjs(time).format('YYYY-MM-DD 23:59:59');
        } else if (type === 2) {
          params.month = time.split('-')[1];
          params.year = time.split('-')[0];
        } else if (type === 3) {
          params.year = time;
        } else if (type === 4) {
          params.years = Array.from({ length: 5 }, (_, i) => time - i).reverse();
        }
        return params;
      };

      try {
        const { type, time, plantId, chartType, percentType } = data;
        const params = getParams(type, time, plantId);
        const res = await interfaceArr[chartType][type](params);
        const result = percentType ? await interfaceArr[percentType][type](params) : null;

        return Promise.resolve({ res, result });
      } catch (error) {
        console.warn(error)
      }
    }
  },
}
