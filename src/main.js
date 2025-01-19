import Vue from 'vue'
import App from './App.vue'

// import xhb from '@/utils/xhb.plugin'
import store from './store'
import router from './router'
import './plugins'
import '@/layouts/export'
import i18n from '@/i18n'
import dayjs from 'dayjs'
import * as echarts from 'echarts/core'
import directives from '@/directives'
import * as utils from '@/utils'
import * as prettyLog from "@/utils/prettyLog";

/**
 * @author xhb
 * @description 生产环境默认都使用mock，如果正式用于生产环境时，记得去掉
 */

// if (process.env.NODE_ENV !== 'production') {//非生产环境使用
// const { mockXHR } = require('@/utils/static')
// mockXHR();
// window.console.log = function(){}
// Vue.mixin(testIdMixin);
// }

Vue.config.productionTip = false
//全局赋值
Vue.prototype.$i8n = i18n
Vue.prototype.$dayjs = dayjs
Vue.prototype.$echarts = echarts
Vue.prototype.$utils = utils
// Vue.prototype.$xhb = xhb
// Vue.prototype.$store = store;

// 自定义指令加载到全局
directives(Vue)

new Vue({
  render: (h) => h(App),
  router,
  i18n,
  store,
}).$mount('#app')

