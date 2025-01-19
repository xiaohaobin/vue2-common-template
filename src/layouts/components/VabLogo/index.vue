<template>
  <div :class="['logo-container-' + layout, { 'bg-transparent': isShow }]">
    <router-link to="/">
      <!-- 这里是logo变更的位置 -->
      <!-- <vab-remix-icon v-if="logo" :icon-class="logo" class="logo" /> -->
      <img src="../../../assets/logo/growatt-oss-logo.png" alt="" srcset="" class="logo-img"/>
      <span class="system-name-pre-line ml-10 mr-10 fs-22">|</span>
      <span class="fs-22 system-name">{{ 'ShineServer' }}</span>
      <!-- <span :class="{ 'hidden-xs-only': layout === 'horizontal' }" :title="title" class="title">
        {{ title }}
      </span> -->
    </router-link>
  </div>
</template>
<script>
  import { mapGetters } from 'vuex'

  export default {
    name: 'VabLogo',
    data() {
      return {
        title: this.$baseTitle,
        isShow: true,
        currentType: 0,
        currentPath: '/index',
      }
    },
    computed: {
      ...mapGetters({
        logo: 'settings/logo',
        layout: 'settings/layout',
      }),
    },
    watch: {
      '$route.path': {
        handler(toPath, fromPath) {
          this.currentPath = toPath
          if (toPath === '/index') {
            this.isShow = true
          } else {
            this.isShow = false
          }
        },
        deep: true,
        immediate: true,
      },
    },
    mounted() {
      this.$baseEventBus.$on('handleCardType', (value, isThree) => {
        this.isShow = isThree
        this.currentType = value
      })
    },
    beforeDestroy() {
      this.$baseEventBus.$off('handleCardType')
    },
    methods: {
      //菜单鼠标移入/出事件
      handlerMouse(value) {
        if (this.currentPath === '/index') {
          this.isShow = this.currentType === 0 ? value : false
        } else {
          this.isShow = false
        }
      },
    },
  }
</script>
<style lang="scss" scoped>
  @mixin container {
    position: relative;
    height: $base-top-bar-height;
    overflow: hidden;
    line-height: $base-top-bar-height;
    background: $base-menu-background;
  }

  @mixin logo {
    display: inline-block;
    width: 34px;
    height: 34px;
    margin-right: 3px;
    color: $base-title-color;
    vertical-align: middle;
  }

  @mixin title {
    display: inline-block;
    overflow: hidden;
    font-size: 24px;
    line-height: 55px;
    color: $base-title-color;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: middle;
  }

  .logo-container-horizontal {
    @include container;

    .logo {
      @include logo;
    }

    .title {
      @include title;
    }
  }

  .logo-container-vertical {
    @include container;

    height: $base-logo-height;
    line-height: $base-logo-height;
    text-align: center;

    .logo {
      @include logo;
    }

    .title {
      @include title;

      max-width: calc(#{$base-left-menu-width} - 60px);
    }
  }
  .system-name,
  .system-name-pre-line {
    vertical-align: super;
    color: $Growatt-logo-color;
    font-weight: bold;
  }
  .system-name-pre-line {
    color: $Growatt-logo-color;
    font-weight: bold;
  }
  .logo-img{
    position: relative;
    top: -2px;
    height: 24px;
    width: auto;
  }
</style>
