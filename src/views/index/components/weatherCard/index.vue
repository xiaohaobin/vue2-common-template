<!-- 天气 -->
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
      <div class="box-top flex-center">
        <div class="current-weather">
          <div class="box-item flex-center">
            <div class="box-item-value">
              <img class="weather-img" :src="itemImg(weatherData.current.icon)" alt="weather Image" />
              <span class="weather-text">{{ weatherData.current.weather }}</span>
            </div>
            <div class="box-item-value box-left">
              <div class="address flex-center">
                <svg class="iconpark-icon icon"><use href="#zuobiao"></use></svg>
                <span class="weather-address ml-5">{{ weatherData.current.address }}</span>
              </div>
              <div class="data flex-center">
                <div class="data-item flex-flex-column">
                  <span class="value">{{ weatherData.current.min }}</span>
                  <!-- 最低温度(°C) -->
                  <span class="label">{{ $t('EZpgisAm_ZmOItudB_UbXdQ') + '(°C)' }}</span>
                </div>
                <div class="data-item flex-flex-column">
                  <span class="value">{{ weatherData.current.max }}</span>
                  <!-- 最高温度(°C) -->
                  <span class="label">{{ $t('qnmpagqa_dKhHyjXY_LLzfQ') + '(°C)' }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="box-bottom flex-center">
        <div class="box-bottom-item" v-for="item in weatherData.list" :key="item.time">
          <div class="time">{{ item.time }}</div>
          <div class="icon">
            <img class="icon-img" :src="itemImg(item.icon)" alt="weather Image" />
          </div>
          <div class="value-box flex-flex-column">
            <span class="value">{{ item.min }}</span>
            <!-- 最低温度(°C) -->
            <span class="label">{{ $t('EZpgisAm_ZmOItudB_UbXdQ') + '(°C)' }}</span>
          </div>
          <div class="value-box flex-flex-column">
            <span class="value">{{ item.max }}</span>
            <!-- 最高温度(°C) -->
            <span class="label">{{ $t('qnmpagqa_dKhHyjXY_LLzfQ') + '(°C)' }}</span>
          </div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script>
  import { mapGetters } from 'vuex'

  export default {
    name: 'weatherCard',
    components: {},
    props: {
      weatherArr: {
        type: Object,
        default: () => {},
      },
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
        weatherData: {
          current: {
            // time: '6.17',
            // icon: '101',
            // min: 14,
            // max: 24,
            // weather: '多云',
            // address: '深圳市',
            // windVelocity: 0.03,
          },
          list: [],
        },
      }
    },
    computed: {
      ...mapGetters({
        getPlantInfo: 'overview/getPlantInfo',
      }),
      itemImg() {
        return (icon) => {
          try {
            return require(`/src/assets/weather/${icon}.png`)
          } catch (error) {
            return require(`/src/assets/weather/999.png`)
          }
        }
      },
    },
    watch: {
      weatherArr: {
        handler(newVal, oldVal) {
          if (!newVal) return
          const { basic, sevenDay } = newVal
          const { city } = this.getPlantInfo
          const data = sevenDay.map((i) => {
            const date = i.fxDate.split('-')
            return {
              time: Number(date[1]) + '.' + date[2],
              icon: i.iconDay,
              min: i.tempMin,
              max: i.tempMax,
              weather: i.textDay,
              address: basic.parent_city,
              // windVelocity: i.windSpeedDay,
            }
          })
          this.weatherData.current = data[0]
          this.weatherData.list = data.slice(1)
        },
        immediate: true,
        deep: true,
      },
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
      .box-top {
        position: relative;
        width: 100%;
        height: calc(100% - 439px);
        .current-weather {
          height: 170px;
          position: absolute;
          top: 45%;
          transform: translateY(-50%);
          .box-item {
            justify-content: center;
            align-items: center;
            font-size: 16px;
            color: rgba(0, 0, 0, 0.7);
            &-value {
              display: flex;
              flex-direction: column;
              justify-content: flex-end;
              align-items: center;
              min-width: 128px;
              height: 166px;
              .weather-img {
                width: 128px;
                height: 128px;
              }
              .value {
                font-size: 46px;
                font-weight: bold;
                margin-bottom: 10px;
                color: rgba(0, 0, 0, 0.9);
              }
              .label {
                font-size: 14px;
              }
            }
            .box-left {
              align-items: flex-start;
              padding-left: 20px;
              box-sizing: border-box;
              .address {
                align-items: center;
                margin-bottom: 10px;
                .icon {
                  width: 24px;
                  height: 24px;
                }
              }
              .data {
                .data-item {
                  min-width: 100px;
                  margin-right: 30px;
                  &:first-child {
                    position: relative;
                    &::after {
                      content: '';
                      position: absolute;
                      right: 0px;
                      top: 8px;
                      width: 1px;
                      height: 40px;
                      background-color: rgba(0, 0, 0, 0.08);
                    }
                  }
                }
              }
            }
            .weather-text {
              font-size: 24px;
              font-weight: bold;
              color: rgba(0, 0, 0, 0.9);
            }
            .weather-icon {
              margin: 0 5px 0 24px;
              width: 16px;
              height: 16px;
            }
            .weather-address {
              margin-right: 5px;
              font-size: 24px;
            }
            .weather-label {
              font-size: 24px;
            }
            .weather-value {
              font-weight: 700;
              font-size: 32px;
              color: rgba(0, 0, 0, 0.9);
              margin-right: 3px;
            }
          }
        }
      }
      .box-bottom {
        width: 100%;
        height: 439px;
        border-radius: 8px;
        background: rgba(255, 255, 255, 0.9);
        &-item {
          width: calc(100% / 6);
          height: 100%;
          padding: 48px 0 48px 48px;
          // border-right: 1px solid #edefea;
          box-sizing: border-box;
          &:last-child {
            border: none;
          }
          .time {
            font-size: 16px;
            color: rgba(0, 0, 0, 0.9);
          }
          .icon {
            margin: 32px 0 24px;
            width: 90px;
            height: 90px;
            .icon-img {
              width: 100%;
              height: 100%;
            }
          }
          .value-box {
            margin-bottom: 30px;
            font-size: 14px;
            color: rgba(0, 0, 0, 0.7);
            .value {
              margin-bottom: 10px;
              font-weight: 700;
              font-size: 24px;
              color: rgba(0, 0, 0, 0.9);
            }
          }
        }
      }
    }
  }
</style>
