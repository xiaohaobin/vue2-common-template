<!-- 卡片列表 -->
<template>
  <div class="card-content" :class="{ 'card-active': cardObj.isFocus }">
    <!-- header -->
    <div class="card-header flex-space-between">
      <span class="title">{{ currentTitle }}</span>
      <svg class="iconpark-icon icon-scale" v-if="!currentFocus" @click="handleClick(cardObj)"><use href="#fangda"></use></svg>
    </div>
    <!-- middle -->
    <div class="card-middle" v-if="[2, 3, 4, 5, 7].includes(currentType)">
      <!-- 负载消耗 -->
      <div class="middle-item" v-if="currentType === 3">
        <span class="value" :style="{ color: currentColor }">
          {{ listObj.value !== null ? $utils.formatPowerNumber(listObj.value, listObj.unit) : '--' }}
        </span>
        <div>
          <span class="title mr-5">{{ listObj.title }}</span>
          <span class="unit">({{ $utils.getUnitByNumber(listObj.value, listObj.unit) }})</span>
        </div>
      </div>
      <!-- 天气 -->
      <div class="weather-item" v-if="currentType === 5">
        <div class="item" v-for="(item, index) in weatherObj" :key="index">
          <span class="ml-5" v-if="index === 0">{{ item.address ? item.address : '--' }}</span>
          <span v-else>{{ item.value }}{{ item.unit }}</span>
          <div class="box" :class="{ 'border-none': index === 2 }">
            <div class="card-icon">
              <img class="icon" :src="itemImg(item.icon)" alt="weather Image" />
              <span class="value" v-if="index === 0">{{ item.value }}</span>
              <span class="unit" v-if="index === 0">{{ item.unit }}</span>
            </div>
            <div class="time" v-if="index !== 0">{{ item.time }}</div>
          </div>
        </div>
      </div>
      <!-- 电池、电网、收益 -->
      <div class="btn-item flex-flex-row" v-if="[2, 4, 7].includes(currentType)">
        <template v-for="(i, k) in currentList">
          <div class="btn" :key="k" :class="{ 'btn-active': i.isActive }" @click="handleTab(i)" v-if="i.isOpen">
            {{ i.label }}
          </div>
        </template>
      </div>
    </div>
    <!-- bottom -->
    <div class="card-bottom">
      <!-- 光伏发电、参数对比 -->
      <div class="bottom-item bottom-pv" v-if="[1, 6].includes(currentType)">
        <div class="pv-item flex-center" v-resize="getCardSize">
          <div class="bg-img-full" :class="currentImg"></div>
        </div>
        <div class="pv-item flex-flex-column">
          <div v-for="(item, index) in listArr" :key="index">
            <div class="value">
              {{ item.value !== null ? $utils.formatPowerNumber(item.value, item.unit) : '--' }}
            </div>
            <div class="title">{{ item.title }} ({{ $utils.getUnitByNumber(item.value, item.unit) }})</div>
          </div>
        </div>
      </div>
      <!-- 电池、电网、收益 -->
      <div class="bottom-item bottom-bat" v-if="[2, 4, 7].includes(currentType)" :class="{ 'bottom-income': currentType === 7 }">
        <div class="pv-item flex-center">
          <div class="bg-img-full" :class="currentImg"></div>
        </div>
        <div class="pv-item flex-flex-column">
          <div v-for="(item, index) in listArr" :key="index">
            <div class="value">
              {{ item.value !== null ? $utils.formatPowerNumber(item.value, item.unit) : '--' }}
            </div>
            <div class="title">{{ item.title }} ({{ $utils.getUnitByNumber(item.value, item.unit) }})</div>
          </div>
        </div>
      </div>
      <!-- 负载消耗 -->
      <div class="bottom-item bottom-progress" v-if="currentType === 3">
        <div class="percent flex-space-between">
          <div class="percent-item" v-for="(item, index) in listArr" :key="index">
            {{ item.percent }}
            <span class="unit">%</span>
          </div>
        </div>
        <div class="progress flex-space-between" v-if="listArr.length !== 0" :class="{ 'box-noData': !allProgress }">
          <div
            v-for="(item, index) in listArr"
            :key="index"
            :class="{ 'progress-radius': item.isProgress && !allProgress }"
            :style="{ backgroundColor: item.color, width: item.percent + '%' }"
          ></div>
        </div>
        <div class="data" v-for="(item, index) in listArr" :key="index">
          <div class="title" :style="{ color: item.color }">{{ item.title }}</div>
          <div class="value">
            {{ item.value !== null ? $utils.formatPowerNumber(item.value, item.unit) : '--' }}
            <span class="unit">{{ $utils.getUnitByNumber(item.value, item.unit) }}</span>
          </div>
        </div>
      </div>
      <!-- 天气 -->
      <div class="bottom-item" v-if="currentType === 5">
        <div class="item" v-for="(item, index) in weatherArr" :key="index">
          <div class="value">{{ item.value !== null ? item.value : '--' }}</div>
          <div class="title">{{ item.title }} ({{ item.unit }})</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'cardList',
    props: {
      cardObj: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        listObj: [], // 中间数据
        listArr: [], // 列表数据
        weatherObj: [], // 未来3小时天气
        weatherArr: [], // 未来七天天气
        currentType: 1, // 当前卡片类型
        currentFocus: false, // 当前激活的卡片
        currentTitle: '', // 当前卡片的标题
        currentColor: '', // 特殊颜色
        currentList: [], // 电池放电充电列表
        currentImg: '', // 当前卡片图片
        cardW: 140,
        cardH: 140,
      }
    },
    computed: {
      // 天气图标
      itemImg() {
        return (icon) => {
          try {
            return require(`/src/assets/weather/${icon}.png`)
          } catch (error) {
            return require(`/src/assets/weather/999.png`)
          }
        }
      },
      // 数据都大于0
      allProgress() {
        let res = this.listArr.every((i) => i.value > 0)
        return res
      },
    },
    watch: {
      cardObj: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          const { type, isFocus, title, titleColor, img, data, btnList } = newVal
          this.currentType = type
          this.currentFocus = isFocus
          this.currentTitle = title
          this.currentColor = titleColor
          this.currentList = btnList
          this.currentImg = img
          this.listObj = []
          this.listArr = []

          switch (type) {
            case 1:
              this.listArr.push(...data)
              break
            case 2:
            case 4:
            case 7:
              btnList.forEach((item) => {
                if (item.isActive) {
                  this.listArr = item.data
                }
              })
              break
            case 3:
              this.processTypeThree(data)
              break
            case 5:
              this.weatherObj = newVal.data
              this.weatherArr = newVal.list
              break
            default:
              this.processDefaultType(data)
              break
          }
        },
        immediate: true,
      },
    },
    methods: {
      // 点击展开卡片
      handleClick(cardObj) {
        this.$emit('handleClick', cardObj)
      },
      // 切换tab
      handleTab(data) {
        this.currentList.forEach((item) => {
          item.isActive = data.id === item.id
          item.isActive && (this.listArr = item.data)
        })
      },
      // 卡片数据处理
      processTypeThree(data) {
        this.listObj = data[0]

        const arr = data.slice(1)
        const sum = arr.reduce((total, item) => total + Number(item.value), 0)
        this.listArr = arr.map((item, index) => ({
          ...item,
          isProgress: item.value !== 0,
          color: index === 0 ? '#13c2c2' : '#1890ff',
          percent: item.value === 0 || sum === 0 ? 0 : ((item.value / sum) * 100).toFixed(2),
        }))
      },
      processDefaultType(data) {
        this.listObj = data[0]
        this.listArr.push(...data.slice(1))
      },
      getCardSize({ width, height }) {
        this.cardW = 140 * (width / 140)
        this.cardH = width / (width / 140)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .card {
    &-content {
      display: flex;
      flex-direction: column;
      width: 100%;
      padding: 0 12px;
      box-sizing: border-box;
      border-radius: 12px;
      border: 1px solid transparent;
      overflow: hidden;
    }
    &-header {
      align-items: center;
      width: 100%;
      height: 45px;
      border-radius: 10px 10px 0 0;
      .title {
        font-size: 16px;
        font-weight: bold;
        line-height: 24px;
        color: rgba(0, 0, 0, 0.8);
      }
    }
    &-middle {
      width: 100%;
      .middle-item {
        display: flex;
        align-items: center;
        flex-direction: column;
        font-size: 16px;
        color: rgba(0, 0, 0, 0.7);
        .value {
          font-size: 38px;
          font-weight: bold;
          color: rgba(0, 0, 0, 0.9);
        }
      }
      .weather-item {
        display: flex;
        align-items: flex-start;
        padding-top: 20px;
        font-size: 16px;
        color: rgba(0, 0, 0, 0.7);
        .item {
          position: relative;
          width: 25%;
          padding-left: 15px;
          font-size: 14px;
          box-sizing: border-box;
          &::after {
            content: '';
            position: absolute;
            right: 0;
            top: 30px;
            width: 1px;
            height: 48px;
            background-color: rgba(0, 0, 0, 0.08);
          }
          &:first-child {
            width: 50%;
            padding-left: 0;
          }
          &:last-child {
            &::after {
              content: '';
              display: none;
            }
          }
          .box {
            margin: 10px 0;
            font-size: 14px;
            color: rgba(0, 0, 0, 0.7);
            .card-icon {
              display: flex;
              align-items: center;
              margin-bottom: 12px;
            }
            .icon {
              display: inline-block;
              width: 40px;
              height: 40px;
            }
            .value {
              margin-left: 6px;
              font-size: 24px;
              font-weight: bold;
            }
            .unit {
              font-size: 16px;
              font-weight: bold;
            }
          }
          .border-none {
            border: none;
          }
        }
      }
      .btn-item {
        height: 48px;
        padding: 5px;
        border-radius: 12px;
        box-sizing: border-box;
        background: rgba(0, 0, 0, 0.04);
        .btn {
          width: 50%;
          height: 38px;
          line-height: 38px;
          font-size: 16px;
          font-weight: bold;
          color: rgba(0, 0, 0, 0.698);
          text-align: center;
          cursor: pointer;
        }
        .btn-active {
          height: 38px;
          line-height: 38px;
          border-radius: 10px;
          color: #50941c;
          background: #ffffff;
          box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.15);
        }
      }
      .btn-bg {
        background: #ffffff;
      }
    }
    &-bottom {
      width: 100%;
      .bottom-item {
        display: flex;
        flex-wrap: wrap;
        width: 100%;
        gap: 24px 0;
        padding: 20px 0 24px;
        box-sizing: border-box;
        .item {
          width: 50%;
          padding-left: 24px;
          color: rgba(0, 0, 0, 0.7);
          font-size: 14px;
          box-sizing: border-box;
          &:nth-child(odd) {
            padding-right: 20px;
            padding-left: 12px;
            border-right: 1px solid rgba(0, 0, 0, 0.08);
          }
          .value {
            margin-bottom: 4px;
            font-size: 20px;
            font-weight: bold;
          }
          .text-color {
            color: #356e0f;
          }
        }
      }
      .bottom-pv {
        display: flex;
        align-items: center;
        gap: 20px;
        padding: 20px 0 36px;
        box-sizing: border-box;
        .pv-item {
          justify-content: center;
          width: calc((100% - 20px) / 2);
          box-sizing: border-box;
          font-size: 18px;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.7);
          &:last-child {
            gap: 20px 0;
          }
          .item-bat {
            gap: 20px 0;
          }
          .title {
            margin-top: 4px;
            font-size: 14px;
            font-weight: normal;
          }
        }
        .img-pv {
          width: 140px;
          height: 140px;
          background-image: url('~@/assets/overview/img-pv.png');
        }
        .img-params {
          width: 140px;
          height: 140px;
          background-image: url('~@/assets/overview/img-params.png');
        }
      }
      .bottom-bat {
        display: flex;
        align-items: center;
        gap: 20px;
        padding: 15px 0 30px;
        box-sizing: border-box;
        .pv-item {
          justify-content: center;
          width: calc((100% - 20px) / 2);
          box-sizing: border-box;
          font-size: 18px;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.7);
          &:last-child {
            gap: 20px 0;
          }
          .item-bat {
            gap: 20px 0;
          }
          .title {
            margin-top: 4px;
            font-size: 14px;
            font-weight: normal;
          }
        }
        .img-bat {
          width: 140px;
          height: 140px;
          background-image: url('~@/assets/overview/img-bat.png');
        }
        .img-grid {
          width: 140px;
          height: 140px;
          background-image: url('~@/assets/overview/img-grid.png');
        }
        .img-income {
          width: 140px;
          height: 140px;
          background-image: url('~@/assets/overview/img-income.png');
        }
      }
      .bottom-income {
        padding: 15px 0 20px;
      }
      .bottom-progress {
        gap: 8px 0;
        padding: 20px 4px 24px;
        box-sizing: border-box;
        .percent {
          width: 100%;
          .percent-item {
            font-size: 16px;
            font-weight: bold;
            color: rgba(0, 0, 0, 0.7);
            &:last-child {
              margin-right: 0;
            }
            .unit {
              font-size: 14px;
              font-weight: normal;
            }
          }
        }
        .progress {
          align-items: center;
          gap: 0.65%;
          width: 100%;
          height: 8px;
          border-radius: 4px;
          overflow: hidden;
          & > div {
            height: 100%;
          }
          .progress-radius {
            border-radius: 4px;
          }
        }
        .box-noData {
          background: rgba(0, 0, 0, 0.08);
        }
        .data {
          display: flex;
          flex-direction: column;
          justify-content: space-around;
          width: 50%;
          font-size: 14px;
          box-sizing: border-box;
          &:last-child {
            align-items: flex-end;
          }
          .title {
            margin-bottom: 4px;
            font-weight: bold;
          }
          .value {
            font-size: 20px;
            font-weight: bold;
            color: rgba(0, 0, 0, 0.7);
            .unit {
              font-size: 14px;
              font-weight: normal;
            }
          }
        }
      }
    }
    &-active {
      border: 1px solid $base-color-default;
    }
  }
</style>
