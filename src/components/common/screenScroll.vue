<template>
  <div class="wrapper-box" ref="wrapper" @mouseenter="initScroll" @scroll="onScroll" :style="{ 'max-height': maxHeight + 'px' }">
    <!-- 自定义滚动条 -->
    <div
      class="wrapper-bar"
      ref="wrapperBar"
      v-if="isLeftRight && !this.isMobile && isScroll"
      :style="{ left: left + 'px', top: top + '%' }"
    >
      <div class="bar-inner" ref="barInner" :style="{ 'margin-top': barTop + 'px' }"></div>
    </div>
    <div class="wrapper-bar" ref="wrapperBar" v-if="!isLeftRight && isScroll" :style="{ right: right + 'px', top: top + '%' }">
      <div class="bar-inner" ref="barInner" :style="{ 'margin-top': barTop + 'px' }"></div>
    </div>
    <!-- 内容区 -->
    <slot></slot>
  </div>
</template>

<script>
  export default {
    name: 'screenScroll',
    props: {
      isMobile: {
        type: Boolean,
        default: false,
      },
      maxHeight: {
        type: Number,
        default: 787,
      },
      scrollType: {
        type: Number,
        default: 0,
      },
      left: {
        type: Number,
        default: 0,
      },
      right: {
        type: Number,
        default: 0,
      },
      top: {
        type: Number,
        default: 50,
      },
    },
    data() {
      return {
        scrollHeight: 0, // 滚动条可滚动高度
        diff: 0, // 高度差
        ratio: 0, // 滚动条偏移率
        barTop: 0, // 滚动条到顶部距离
        barHeight: 0, // 滚动条高度
      }
    },
    computed: {
      // 是否展示滚动条
      isScroll() {
        return this.maxHeight < this.scrollHeight
      },
      isLeftRight() {
        return this.left > this.right
      },
    },
    watch: {
      // 重新计算滚动条高度
      scrollType: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          this.initScroll()
        },
      },
    },
    mounted() {
      this.initScroll()
      window.addEventListener('resize', this.initScroll)
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.initScroll)
    },
    methods: {
      // 初始化滚动条参数
      initScroll() {
        setTimeout(() => {
          this.$nextTick(() => {
            // 高度差 = 滚动条可滚动高度 - 盒子可视区高度
            this.diff = this.$refs.wrapper?.scrollHeight - this.$refs.wrapper?.clientHeight
            // 滚动条可滚动高度
            this.scrollHeight = this.$refs.wrapper?.scrollHeight
            // 自定义滚动条高度差 = 自定义盒子可视区高度 - 自定义义滑块高度
            this.barHeight = this.$refs.wrapperBar?.clientHeight - this.$refs.barInner?.clientHeight
          })
        }, 300)
      },
      // 滚动事件
      onScroll(e) {
        //获取原生滚动盒子的百分比
        this.ratio = Math.ceil((e.target.scrollTop * 100) / this.diff)
        //计算自定义滑块上边距
        this.barTop = this.barHeight * (this.ratio / 100)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .wrapper-box {
    position: relative;
    .wrapper-bar {
      position: fixed;
      // left: 32px;
      // top: 50%;
      transform: translateY(-140px);
      width: 5px;
      height: 280px;
      border-radius: 100px;
      background: rgba(255, 255, 255, 0.7);
      overflow: hidden;
      .bar-inner {
        width: 5px;
        height: 122px;
        border-radius: 100px;
        background: #d7d7da;
        transition: marginTop 1s linear;
      }
    }
  }
</style>
