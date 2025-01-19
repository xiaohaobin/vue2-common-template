<template>
  <div class="index-box flex-space-between" :class="{ 'index-active': cardObj.isFocus }">
    <!-- 标题、展开按钮 -->
    <cardHeader :currentObj="currentObj" :currentTitle="currentTitle" :currentFocus="cardObj.isFocus"></cardHeader>
    <!-- 光伏发电、电池、电网、参数对比、收益 -->
    <cardContent :currentObj="currentObj" v-if="![3, 5].includes(currentType)"></cardContent>
    <!-- 负载消耗 -->
    <cardPayLoad :currentObj="currentObj" v-if="currentType === 3"></cardPayLoad>
    <!-- 天气 -->
    <cardWeather :currentObj="currentObj" v-if="currentType === 5"></cardWeather>
  </div>
</template>

<script>
  import cardHeader from './cardHeader.vue'
  import cardContent from './cardContent.vue'
  import cardWeather from './cardWeather.vue'
  import cardPayLoad from './cardPayLoad.vue'
  export default {
    name: 'cardItem',
    components: {
      cardHeader,
      cardContent,
      cardWeather,
      cardPayLoad,
    },
    props: {
      cardObj: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        currentTitle: '', // 当前卡片的标题
        currentObj: {}, // 当前卡片
        currentType: 1, // 当前卡片类型
      }
    },
    watch: {
      cardObj: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          this.currentObj = newVal
          this.currentTitle = newVal.title
          this.currentType = newVal.type
        },
        immediate: true,
      },
    },
    mounted() {},
    methods: {},
  }
</script>

<style lang="scss" scoped>
  .index-box {
    flex-direction: column;
    gap: 10px;
    width: 100%;
    padding: 16px 12px 12px;
    border-radius: 12px;
    background: #f5f6f8;
    box-sizing: border-box;
    border: 1px solid transparent;
  }
  .index-active {
    border: 1px solid $base-color-default;
  }
</style>
