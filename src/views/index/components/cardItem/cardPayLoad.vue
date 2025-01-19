<template>
  <div class="index-payLoad flex-space-between">
    <div class="payLoad-data">
      <span class="value">
        {{ listObj.value !== null ? $utils.formatPowerNumber(listObj.value, listObj.unit) : '--' }}
      </span>
      <div>
        <span class="title mr-5">{{ listObj.title }}</span>
        <span class="unit">({{ $utils.getUnitByNumber(listObj.value, listObj.unit) }})</span>
      </div>
    </div>
    <div class="payLoad-progress flex-flex-column">
      <div class="progress-item percent">
        <div class="percent-item" v-for="(item, index) in listData" :key="index" :style="{ color: item.color }">
          {{ item.percent }}
          <span class="unit">%</span>
        </div>
      </div>
      <div class="progress-item progress" :class="{ noData: !isAll }">
        <div
          v-for="(item, index) in listData"
          :key="index"
          :class="{ 'one-radius': item.isProgress && !isAll }"
          :style="{ backgroundColor: item.color, width: item.percent + '%' }"
        ></div>
      </div>
      <div class="progress-item">
        <div class="title" :style="{ color: item.color }" v-for="(item, index) in listData" :key="index">{{ item.title }}</div>
      </div>
      <div class="progress-item">
        <div class="value" v-for="(item, index) in listData" :key="index">
          {{ item.value !== null ? $utils.formatPowerNumber(item.value, item.unit) : '--' }}
          <span class="unit">{{ $utils.getUnitByNumber(item.value, item.unit) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'cardPayLoad',
    props: {
      currentObj: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        listObj: [], // 中间数据
        listData: [], // 列表数据
      }
    },
    watch: {
      currentObj: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          this.processTypeThree(newVal.data)
        },
        immediate: true,
      },
    },
    computed: {
      // 数据都大于0
      isAll() {
        let res = this.listData.every((i) => i.value > 0)
        return res
      },
    },
    methods: {
      // 卡片数据处理
      processTypeThree(data) {
        this.listObj = data[0]

        const arr = data.slice(1)
        const sum = arr.reduce((total, item) => total + Number(item.value), 0)
        this.listData = arr.map((item, index) => ({
          ...item,
          isProgress: item.value !== 0,
          color: index === 0 ? '#61A128' : '#1890ff',
          percent: item.value === 0 || sum === 0 ? 0 : ((item.value / sum) * 100).toFixed(2),
        }))
      },
    },
  }
</script>

<style lang="scss" scoped>
  .index-payLoad {
    flex-direction: column;
    gap: 45px;
    width: 100%;
    height: calc(100% - 36px);
    padding: 20px 12px 12px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.9);
    border: 0.8px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.04);
    box-sizing: border-box;
    .payLoad-data {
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
    .payLoad-progress {
      gap: 10px;
      .progress-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        .title {
          font-size: 14px;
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
      .percent {
        width: 100%;
        .percent-item {
          font-size: 16px;
          font-weight: bold;
          color: rgba(0, 0, 0, 0.7);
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
        .one-radius {
          border-radius: 4px;
        }
      }
      .noData {
        gap: 0;
        background: rgba(0, 0, 0, 0.08);
      }
    }
  }
</style>
