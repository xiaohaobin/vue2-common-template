<template>
  <div class="index-header flex-space-between">
    <span class="title">{{ currentTitle }}</span>
    <svg class="iconpark-icon icon-scale" v-if="!currentFocus" @click="handleLaunch(currentObj)"><use href="#fangda"></use></svg>
  </div>
</template>

<script>
  export default {
    name: 'cardHeader',
    props: {
      currentObj: {
        type: Object,
        default: () => {},
      },
      currentTitle: {
        type: String,
        default: '',
      },
      currentFocus: {
        type: Boolean,
        default: false,
      },
    },
    data() {
      return {}
    },
    methods: {
      // 点击展开卡片
      handleLaunch(value) {
        this.$baseEventBus.$emit('handleLaunch', value)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .index-header {
    align-items: center;
    width: 100%;
    line-height: 24px;
    border-radius: 10px 10px 0 0;
    .title {
      font-size: 16px;
      font-weight: bold;
      line-height: 24px;
      color: rgba(0, 0, 0, 0.8);
    }
  }
</style>
