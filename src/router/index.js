/**
 * @author xhb
 * @description router全局配置，如有必要可分文件抽离，其中asyncRoutes只有在intelligence模式下才会用到，文档中已提供路由的基础图标与小清新图标的配置方案，请仔细阅读
 */
import Cookies from 'js-cookie'
import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/layouts'
import EmptyLayout from '@/layouts/EmptyLayout'
import { publicPath, routerMode } from '@/config'
import i18n from '@/i18n'
import store from '@/store'

Vue.use(VueRouter)
export const constantRoutes = [
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true,
  },
  {
    path: '/401',
    name: '401',
    component: () => import('@/views/401'),
    hidden: true,
  },
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/404'),
    hidden: true,
  },
  {//h5公共页
    path: '/intelligentManagementH5',
    name: 'IntelligentManagementH5',
    component: () => import('@/views/intelligent/h5/intelligentManagementH5'),
    meta: {
      title: i18n.t('创建计划'),//动态电价应用
      titleLangKey:'创建计划',
    },
    hidden: true,
  },
  {//h5公共页
    path: '/intelligentDetailsH5',
    name: 'IntelligentDetailsH5',
    component: () => import('@/views/intelligent/h5/intelligentDetailsH5'),
    meta: {
      title: i18n.t('计划详情页面'),//动态电价应用
      titleLangKey:'计划详情页面',
    },
    hidden: true,
  },
  {//h5公共页
    path: '/planDetailsH5',
    name: 'PlanDetailsH5',
    component: () => import('@/views/intelligent/h5/planDetailsH5'),
    meta: {
      title: i18n.t('计划详情'),//动态电价应用
      titleLangKey:'计划详情',
    },
    hidden: true,
  },
]

export const asyncRoutes = [
  {
    path: '/',
    component: Layout,
    redirect: '/index',
    children: [
      {
        path: 'index',
        name: 'Index',
        component: () => import('@/views/index/index'),
        // component: () => import('@/views/test/index'),
        meta: {
          title: i18n.t('iKQrqpIQ_brthJiur_UdKMC'),//总览
          // icon: 'home',
          affix: true,
          titleLangKey:'iKQrqpIQ_brthJiur_UdKMC',
        },
      },
    ],
  },

  // {
  //   path: '/error',
  //   component: EmptyLayout,
  //   redirect: 'noRedirect',
  //   name: 'Error',
  //   meta: { title: '错误页', icon: 'bug' },
  //   children: [
  //     {
  //       path: '401',
  //       name: 'Error401',
  //       component: () => import('@/views/401'),
  //       meta: { title: '401' },
  //     },
  //     {
  //       path: '404',
  //       name: 'Error404',
  //       component: () => import('@/views/404'),
  //       meta: { title: '404' },
  //     },
  //   ],
  // },

  {
    path: '/plantManagement',
    component: Layout,
    redirect: 'noRedirect',
    name: 'PlantManagement',
    meta: {
      title: i18n.t('device'),//设备
      //  icon: 'sitemap',
      permissions: ['admin'],
      titleLangKey:'device',
    },
    children: [
      {
        path: 'plantList',
        name: 'PlantList',
        component: () => import('@/views/plantManagement/plantList/index'),
        meta: { title: i18n.t('all_plant_list'), titleLangKey:'all_plant_list' },//电站列表
      },
      {
        path: 'deviceList',
        name: 'DeviceList',
        component: () => import('@/views/plantManagement/deviceList/index'),
        meta: { title: i18n.t('xVMDqYsA_CvvAtSbE_lWGxF') ,titleLangKey:'xVMDqYsA_CvvAtSbE_lWGxF'},//设备列表
      },
      {
        path: 'deviceDetails',
        name: 'DeviceDetails',
        component: () => import('@/views/plantManagement/deviceDetails/index'),
        meta: { title: i18n.t('NrakfffL_FvqJLpky_mzXiN'), titleLangKey:'NrakfffL_FvqJLpky_mzXiN' },//设备详情
        hidden: true,

      },
      {
        path: 'deviceCommonConfigPage',
        name: 'DeviceCommonConfigPage',
        component: () => import('@/views/plantManagement/deviceSet/index'),
        meta: { title: i18n.t('设备公共设置页') ,titleLangKey:'设备公共设置页',},//设备公共设置页
        hidden: true,
      },
    ],
  },
  {
    path: '/intelligentManagement',
    component: Layout,
    redirect: 'noRedirect',
    name: 'IntelligentManagement',
    meta: {
      title: i18n.t('bdehVxvI_SZnUMRzj_tQooY'),//智能
      permissions: ['admin'],
      titleLangKey:'bdehVxvI_SZnUMRzj_tQooY',
    },
    children: [
      {
        path: 'intelligentIndex',
        name: 'IntelligentIndex',
        component: () => import('@/views/intelligent/index'),
        meta: {
          title: i18n.t('动态电价应用'),//动态电价应用
          titleLangKey:'动态电价应用',
        },
      },
      {
        path: 'planLog',
        name: 'PlanLog',
        component: () => import('@/views/intelligent/planLog'),
        meta: { title: i18n.t('日志') ,titleLangKey:'日志',},//日志
      },
      {
        path: 'planDetails',
        name: 'PlanDetails',
        component: () => import('@/views/intelligent/planDetails'),
        meta: { title: i18n.t('计划详情'),titleLangKey:'计划详情', },//计划详情
        hidden: true,
      },
      // {
      //   path: 'addPlan',
      //   name: 'AddPlan',
      //   component: () => import('@/views/intelligent/components/stepIndex'),
      //   meta: { title: i18n.t('创建计划') },//计划详情
      //   hidden: true,
      // },
    ],
  },
  // {
  //   path: '/personnelManagement',
  //   component: Layout,
  //   redirect: 'noRedirect',
  //   name: 'PersonnelManagement',
  //   meta: {
  //     title: '系统',
  //     // icon: 'users-cog',
  //     permissions: ['admin']
  //   },
  //   children: [
  //     {
  //       path: 'userManagement',
  //       name: 'UserManagement',
  //       component: () => import('@/views/personnelManagement/userManagement/index'),
  //       meta: { title: '用户管理' },
  //     },
  //     {
  //       path: 'roleManagement',
  //       name: 'RoleManagement',
  //       component: () => import('@/views/personnelManagement/roleManagement/index'),
  //       meta: { title: '角色管理' },
  //     },
  //     {
  //       path: 'menuManagement',
  //       name: 'MenuManagement',
  //       component: () => import('@/views/personnelManagement/menuManagement/index'),
  //       meta: { title: '菜单管理', badge: 'New' },
  //     },
  //   ],
  // },
  {
    path: '*',
    redirect: '/404',
    hidden: true,
  },
]

const router = new VueRouter({
  base: publicPath,
  mode: routerMode,
  scrollBehavior: () => ({
    y: 0,
  }),
  routes: constantRoutes,
})

router.beforeEach((to, from, next) => {
  // console.log('即将进入:', to.path,to); // 打印即将进入的路由路径
  if (to.query && to.query.language) {//应对从其他系统传递语言标识跳转到该系统的处理
    Cookies.set('language', to.query.language);
    store.dispatch('language/setLang', to.query.language) //异步操作,修改全局语言
  }
  // 继续跳转
  next();
});

export function resetRouter() {
  location.reload()
}

export default router
