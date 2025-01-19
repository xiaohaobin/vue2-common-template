<template>
  <div class="index-wrap">
    <div class="index-box">
      <div class="box-img bg-img-full"></div>
      <div class="box-text">{{ $t('no_data_n_ser') }}</div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'chartsNoData',
    components: {},

    props: {},

    data() {
      return {}
    },

    computed: {},

    watch: {},

    created() {},

    mounted() {},

    methods: {},
  }
</script>

<style lang="scss" scoped>
  .index-wrap {
    display: flex;
    width: 100%;
    height: 100%;
    .index-box {
      margin: auto;
      width: 180px;
      height: 180px;
      display: flex;
      flex-direction: column;
      justify-content: space-around;
      align-items: center;
      cursor: pointer;
      .box-img {
        width: 100%;
        height: 135px;
        background-image: url('~@/assets/overview/charts-no-data.png');
      }
      .box-text {
        font-size: 16px;
        color: rgba(0, 0, 0, 0.9);
      }
    }
  }
</style>
