/* 公共引入,勿随意修改,修改时需经过确认 */
import Vue from 'vue'
import './element'

import './support'
import '@/styles/vab.scss'
// import '@/remixIcon'
import '@/colorfulIcon'
import '@/config/permission'
import '@/utils/errorLog'
import './vabIcon' //使用vab 自定义icon
import VabPermissions from 'layouts/Permissions'
import Vab from '@/utils/vab'
import VabChart from '@/plugins/echarts'

Vue.use(Vab)
Vue.use(VabPermissions)
Vue.component('VabChart', VabChart)
