<template>
  <div class="index-weather">
    <div class="weather-item flex-center mb-25">
      <div class="item" v-for="(item, index) in listObj" :key="index">
        <span class="ml-5" v-if="index === 0">{{ item.address ? item.address : '--' }}</span>
        <span v-else>{{ item.value }}{{ item.unit }}</span>
        <div class="box" :class="{ 'border-none': index === 2 }">
          <div class="card-icon">
            <img class="icon" :src="weatherIcon(item.icon)" alt="weather Image" />
            <span class="value" v-if="index === 0">{{ item.value }}</span>
            <span class="unit" v-if="index === 0">{{ item.unit }}</span>
          </div>
          <div class="time" v-if="index !== 0">{{ item.time }}</div>
        </div>
      </div>
    </div>
    <div class="weather-item flex-center">
      <div class="item flex-flex-column" v-for="(item, index) in listArr" :key="index">
        <div class="value">{{ item.value !== null ? item.value : '--' }}</div>
        <div class="title">{{ item.title }} ({{ item.unit }})</div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'cardWeather',
    props: {
      currentObj: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        // listObj: [], // 中间数据
        // listArr: [], // 列表数据
      }
    },
    computed: {
      weatherIcon() {
        return (icon) => {
          try {
            return require(`/src/assets/weather/${icon}.png`)
          } catch (error) {
            return require(`/src/assets/weather/999.png`)
          }
        }
      },
      listObj() {
        return this.currentObj.data || []
      },
      listArr() {
        return this.currentObj.list || []
      },
    },
  }
</script>

<style lang="scss" scoped>
  .index-weather {
    width: 100%;
    height: calc(100% - 60px);
    padding: 18px;
    border-radius: 8px;
    background: rgba(255, 255, 255, 0.9);
    border: 0.8px solid rgba(0, 0, 0, 0.08);
    box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.04);
    box-sizing: border-box;
    .weather-item {
      width: 100%;
      &:first-child {
        align-items: flex-start;
        height: 60%;
        font-size: 16px;
        color: rgba(0, 0, 0, 0.7);
        .item {
          position: relative;
          width: 25%;
          padding-left: 10px;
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
      &:last-child {
        height: 40%;
        .item {
          justify-content: flex-end;
          width: 50%;
          padding: 0px 18px 0 0;
          color: rgba(0, 0, 0, 0.7);
          font-size: 14px;
          box-sizing: border-box;
          &:last-child {
            position: relative;
            padding: 0px 18px 0 18px;
            &::before {
              content: '';
              position: absolute;
              top: 65%;
              left: 0px;
              width: 0px;
              height: 40px;
              transform: translateX(0%) translateY(-50%);
              border-left: 1px solid rgba(0, 0, 0, 0.08);
            }
          }
          .value {
            margin-bottom: 4px;
            font-size: 20px;
            font-weight: bold;
          }
        }
      }
    }
  }
</style>
