<template>
  <div class="index-content flex-space-between">
    <div class="content-button flex-space-between" :class="{ hide: btnList.length === 0 }">
      <template v-for="(i, k) in btnList">
        <div
          class="btn-item"
          ref="textElement"
          :style="{ fontSize: fontSize + 'px' }"
          :key="k"
          :class="{ 'btn-active': i.isActive, 'btn-line': btnList.every((v) => v.isOpen) }"
          @click="handleTab(i)"
          v-if="i.isOpen"
        >
          {{ i.label }}
        </div>
      </template>
    </div>
    <div class="content-box flex-space-between">
      <div class="content-item">
        <div class="content-img bg-img-full" :style="{ backgroundImage: setBackgroundImage }"></div>
      </div>
      <div class="content-item content-list" :class="setClassName">
        <div v-for="(item, index) in listData" :key="index">
          <div class="value">
            {{ item.value !== null ? $utils.formatPowerNumber(item.value, item.unit) : '--' }}
          </div>
          <div class="title">{{ item.title }} ({{ $utils.getUnitByNumber(item.value, item.unit) }})</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'cardContent',
    props: {
      currentObj: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        listData: [], // 列表数据
        btnList: [], //按钮列表
        currentImg: '', // 当前卡片图片
        text: '', //要获取的文字
        fontSize: 18, //默认字体大小
        maxWidth: 140, //默认文字框
      }
    },
    watch: {
      currentObj: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          const { type, img, data, btnList } = newVal

          this.currentImg = img
          this.btnList = btnList

          if ([1, 6].includes(type)) {
            this.listData = data
          }
          if ([2, 4, 7].includes(type)) {
            btnList.forEach((item) => {
              item.isActive && (this.listData = item.data)
            })
          }
        },
        immediate: true,
      },
    },
    computed: {
      setClassName() {
        let calssName = ''
        if (this.btnList.length === 0) {
          calssName = 'content-btn'
        }

        if (this.listData.length === 2 && this.btnList.length === 0) {
          calssName = 'content-two'
        }

        if (this.listData.length === 2 && this.btnList.length !== 0) {
          calssName = 'content-two-btn'
        }
        return calssName
      },
      setBackgroundImage() {
        let url = require(`/src/assets/overview/${this.currentImg}.png`)
        return `url(${url})`
      },
    },
    mounted() {
      this.adjustFontSize()
    },
    methods: {
      // 切换tab
      handleTab(data) {
        this.btnList.forEach((item) => {
          item.isActive = data.id === item.id
          item.isActive && (this.listData = item.data)
        })
      },
      getTextWidth(text, font) {
        const canvas = document.createElement('canvas')
        const context = canvas.getContext('2d')
        context.font = font
        return context.measureText(text).width
      },
      adjustFontSize() {
        let font = `${this.fontSize}px MiSans`

        let text = this.$refs.textElement ? this.$refs.textElement[0].innerText : ''

        let textWidth = this.getTextWidth(text, font)

        while (textWidth > this.maxWidth && this.fontSize > 0) {
          this.fontSize -= 1
          textWidth = this.getTextWidth(text, `${this.fontSize}px MiSans`)
        }
      },
    },
  }
</script>

<style lang="scss" scoped>
  .index-content {
    flex-direction: column;
    gap: 10px;
    .content-button {
      width: 100%;
      height: 50px;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.9);
      border: 0.8px solid rgba(0, 0, 0, 0.08);
      box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.04);
      box-sizing: border-box;
      .btn-item {
        width: 50%;
        height: 100%;
        line-height: 48px;
        color: rgba(0, 0, 0, 0.4);
        font-size: 18px;
        font-weight: bold;
        text-align: center;
        cursor: pointer;
      }
      .btn-line {
        position: relative;
        &:first-child::after {
          content: '';
          position: absolute;
          top: 50%;
          right: 0px;
          width: 0px;
          height: 27px;
          transform: translateX(0%) translateY(-50%);
          border: 0.8px solid rgba(0, 0, 0, 0.08);
        }
      }
      .btn-active {
        color: #50941c;
      }
    }
    .content-box {
      align-items: center;
      width: 100%;
      border-radius: 8px;
      background: rgba(255, 255, 255, 0.9);
      border: 0.8px solid rgba(0, 0, 0, 0.08);
      box-shadow: 0px 2px 2px 0px rgba(0, 0, 0, 0.04);
      box-sizing: border-box;
      .content-item {
        display: flex;
        align-items: center;
        width: 50%;
        height: 100%;
        .content-img {
          width: 140px;
          height: 140px;
          margin: auto;
        }
      }
      .content-list {
        gap: 15px;
        padding: 15px 15px 15px 0;
        flex-direction: column;
        justify-content: space-evenly;
        align-items: flex-start;
        box-sizing: border-box;
        .value {
          font-size: 20px;
          font-weight: bold;
          color: rgba(0, 0, 0, 0.9);
        }
        .title {
          margin-top: 4px;
          font-size: 14px;
          font-weight: normal;
          color: rgba(0, 0, 0, 0.7);
        }
      }
      .content-btn {
        gap: 20px;
        padding: 20px 15px 20px 0;
      }
      .content-two {
        gap: 40px;
        padding: 36px 15px 36px 0;
      }
      .content-two-btn {
        gap: 36px;
        padding: 30px 15px 30px 0;
      }
    }
  }
</style>
