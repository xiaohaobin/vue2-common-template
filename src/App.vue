<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script>
  import Cookies from 'js-cookie'
  import i18n from '@/i18n'

  export default {
    name: 'app',
    created() {
      console.log('process.env.VUE_APP_BASE_URL:' + process.env.VUE_APP_BASE_URL)
      console.log('process.env.VUE_APP_ENV_NAME:' + process.env.VUE_APP_ENV_NAME)
    },
    beforeCreate() {
      if (i18n.locale !== Cookies.get('language') && Cookies.get('language')) window.location.reload() //其他系统跳转过来，并且携带的语言language参数与系统本地不对等情况重载
    },
  }
</script>

<style></style>
