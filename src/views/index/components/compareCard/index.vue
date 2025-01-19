<template>
  <el-card class="card-container" shadow="never" :body-style="{ padding: '0px' }">
    <div class="card-header flex-space-between" slot="header">
      <!-- 设备title -->
      <div class="header-item flex-center">
        <span class="header-title mr-10">{{ cardTitle }}</span>
      </div>
      <!-- 刷新/退出图标 -->
      <div class="header-item flex-center">
        <svg class="iconpark-icon icon-scale" @click="onRefresh"><use href="#shuaxin"></use></svg>
        <svg class="iconpark-icon icon-scale ml-20" @click="handleSmall"><use href="#guanbi"></use></svg>
      </div>
    </div>
    <div class="card-content">
      <compare-main></compare-main>
    </div>
  </el-card>
</template>

<script>
  import compareMain from './compareMain.vue'

  export default {
    name: 'cardMain',
    components: {
      compareMain,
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
      return {}
    },
    methods: {
      // 刷新
      onRefresh() {
        this.$baseEventBus.$emit('onRefresh', this.cardType)
      },
      // 缩小卡片
      handleSmall() {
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
    }
  }
</style>
