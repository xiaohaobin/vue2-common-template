<!--  -->
<template>
  <el-popover :content="content" :placement="placement" popper-class="popper-icon" trigger="hover">
    <svg slot="reference" class="iconpark-icon icons" @click="handleClick"><use :href="`#${icon}`"></use></svg>
  </el-popover>
</template>

<script>
  export default {
    name: 'popoverIcon',
    props: {
      placement: {
        type: String,
        default: 'top-start',
      },
      content: {
        type: String,
        default: '',
      },
      icon: {
        type: String,
        default: '',
      },
    },
    data() {
      return {}
    },
    computed: {},
    watch: {},
    created() {},
    mounted() {},
    methods: {
      handleClick() {
        this.$emit('handleClick')
      },
    },
  }
</script>

<style lang="scss" scoped>
  ::v-deep {
    .el-popover__reference-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
  .icons {
    color: #b7bcb4;
  }
</style>
