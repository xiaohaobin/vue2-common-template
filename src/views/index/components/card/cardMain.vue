<template>
  <el-card class="card-container" shadow="never" :body-style="{ padding: [0, 6].includes(cardType) ? '0px' : '20px 24px 24px' }">
    <div class="card-header flex-space-between" slot="header">
      <!-- 设备title/提示 -->
      <div class="header-item flex-center">
        <span class="header-title mr-10">{{ cardTitle }}</span>
        <!-- <popover-icon v-if="[1, 2, 3, 4].includes(cardType)" :content="'统计当前电站下设备的数据'" :icon="'xinxizhushi'" /> -->
      </div>
      <!-- 刷新/退出图标 -->
      <div class="header-item flex-center">
        <svg class="iconpark-icon icon-scale" @click="onRefresh"><use href="#shuaxin"></use></svg>
        <svg class="iconpark-icon icon-scale ml-20" v-if="cardType !== 0" @click="handleSmall"><use href="#guanbi"></use></svg>
      </div>
    </div>
    <div class="card-content">
      <!-- 场景插槽 -->
      <slot></slot>
    </div>
  </el-card>
</template>

<script>
  import popoverIcon from '@/components/common/popoverIcon.vue'
  import screenfull from 'screenfull'
  import localPlantImg from '@/assets/overview/plant-house.png'

  export default {
    name: 'cardMain',
    components: { popoverIcon },
    props: {
      cardTip: {
        type: String,
        default: '',
      },
      cardTitle: {
        type: String,
        default: '',
      },
      cardType: {
        type: Number,
        default: 0,
      },
      isThree: {
        type: Boolean,
        default: true,
      },
      plantInfo: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        isFullscreen: false,
        cardObj: {},
        isPlant: false,
        plantList: [
          {
            id: 'id',
            label: this.$t('number_n_ser'),//'序号',
            value: '',
          },
          // {
          //   id: 'timezone',
          //   label:this.$t('connection_status_n_ser'),
          //   value: 1,
          // },
          {
            id: 'country',
            label: this.$t('country_n_ser'),//'国家',
            value: '',
          },
          {
            id: 'city',
            label: this.$t('city_n_ser'),//'城市',
            value: '',
          },
          {
            id: 'timezone',
            label: this.$t('time_zone'),//'时区',
            value: '',
          },
          {
            id: 'creatDate',
            label: this.$t('data_construction_n_ser'),//'安装日期',
            value: '',
          },
          {
            id: 'nominalPower',
            label: '电站系统容量',
            value: '',
            unit: 'W',
          },
        ],
        isShow: true,
        plantImg: '',
        plantName: '宝安电站',
      }
    },
    watch: {
      isThree: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          this.isShow = this.isThree
        },
        immediate: true,
      },
      plantInfo: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          this.plantName = this.plantInfo.plantName || ''
          this.plantImg = this.plantInfo.plantImageName ? this.plantInfo.plantImageName : localPlantImg
          this.$utils.updateValues(this.plantList, newVal)
        },
        immediate: true,
      },
    },
    mounted() {
      // 监听页面全屏
      window.addEventListener('keydown', this.KeyDown, true)
      this.init()
    },
    beforeDestroy() {
      window.removeEventListener('keydown', this.KeyDown, true)
      this.destroy()
    },
    methods: {
      // 刷新
      onRefresh() {
        this.$baseEventBus.$emit('onRefresh', this.cardType)
      },
      // enter
      KeyDown(event) {
        if (event.keyCode === 122) {
          event.returnValue = false
          this.handlerFullScreen() //触发全屏
        }
      },
      // 全屏点击
      handlerFullScreen() {
        //指定全屏区域元素
        const element = document.getElementById('screenfull')
        if (!screenfull.isEnabled) {
          this.$message({
            message: 'Your browser does not support',
            type: 'warning',
          })
          return false
        }
        screenfull.toggle(element)
      },
      change() {
        this.isFullscreen = screenfull.isFullscreen
      },
      init() {
        if (screenfull.isEnabled) {
          screenfull.on('change', this.change)
        }
      },
      destroy() {
        if (screenfull.isEnabled) {
          screenfull.off('change', this.change)
        }
      },
      // 缩小卡片
      handleSmall() {
        this.isShow = true
        this.$emit('handleClose')
      },
      // 点击显示电站详情
      handlePlant() {
        this.isPlant = !this.isPlant
      },
      // 切换3D/2D
      handleSwitch() {
        this.isShow = !this.isShow
        this.$emit('handleSwitch', this.isShow)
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
    }
    .overflow-auto {
      overflow: auto !important;
    }
  }
</style>
