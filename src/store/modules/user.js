/**
 * 
 * @description 登录、获取用户信息、退出登录、清除accessToken逻辑，不建议修改
 */

import Vue from 'vue'
import { getUserInfo, login, logout } from '@/api/user'
import { getAccessToken, removeAccessToken, setAccessToken } from '@/utils/accessToken'
import { resetRouter } from '@/router'
import { title, tokenName } from '@/config'

const state = () => ({
  accessToken: getAccessToken(),
  username: localStorage.getItem('shineServerUsername') ||'XXX',
  avatar: '',
  permissions: [],
})
const getters = {
  accessToken: (state) => state.accessToken,
  username: (state) => state.username,
  avatar: (state) => state.avatar,
  permissions: (state) => state.permissions,
}
const mutations = {
  setAccessToken(state, accessToken) {
    state.accessToken = accessToken
    setAccessToken(accessToken)
  },
  setUsername(state, username) {
    state.username = username
  },
  setAvatar(state, avatar) {
    state.avatar = avatar
  },
  setPermissions(state, permissions) {
    state.permissions = permissions
  },
}
const actions = {
  setPermissions({ commit }, permissions) {
    commit('setPermissions', permissions)
  },
  async login({ commit }, userInfo) {
    const { data } = await login(userInfo)
    console.log('登录请求的数据',userInfo)
    const accessToken = 'Bearer ' + data[tokenName]
    if (data[tokenName]) {
      commit('setAccessToken', accessToken)
      const hour = new Date().getHours()
      const thisTime = hour < 8 ? '早上好' : hour <= 11 ? '上午好' : hour <= 13 ? '中午好' : hour < 18 ? '下午好' : '晚上好'
      Vue.prototype.$baseNotify(`欢迎登录${title}`, `${thisTime}！`)

      commit('setUsername', userInfo.username)
      // console.log('登录成功',userInfo.username)
      localStorage.setItem('shineServerUsername', userInfo.username)
    } else {
      Vue.prototype.$baseMessage(`登录接口异常，未正确返回${tokenName}...`, 'error')
    }
  },
  /**
   * app调用h5页面，app发送token简单检验；userInfo包含token，language，username，password
   * */ 
  async loginByUrlParam({ commit }, userInfo) {
    const { token } = userInfo;
    console.log('登录请求的数据',userInfo)
    const accessToken = 'Bearer ' + token;
    if (token) {
      commit('setAccessToken', accessToken)
      commit('setUsername', userInfo.username || 'admin')

      localStorage.setItem('shineServerUsername', userInfo.username)
    } else {
      Vue.prototype.$baseMessage(`地址传参异常，未正确返回${JSON.stringify(userInfo)}...`, 'error')
    }
  },
  async getUserInfo({ commit, state }) {

    // console.log("准备调用获取用户信息接口",state.accessToken)
    // const { data } = await getUserInfo(state.accessToken)

    //模拟获取用户信息
    const data = {
        "permissions": [
            "admin"
        ],
        "username": "admin",
        "avatar": "https://i.gtimg.cn/club/item/face/img/2/15922_100.gif"
    };

    if (!data) {
      Vue.prototype.$baseMessage('验证失败，请重新登录...', 'error')
      return false
    }
    let { permissions, username, avatar } = data
    if (permissions && username && Array.isArray(permissions)) {
      commit('setPermissions', permissions)
      // commit('setUsername', username)
      commit('setAvatar', avatar)
      return permissions
    } else {
      Vue.prototype.$baseMessage('用户信息接口异常', 'error')
      return false
    }
  },
  async logout({ dispatch }) {
    await logout(state.accessToken)
    await dispatch('resetAccessToken')
    await resetRouter()
    localStorage.removeItem('shineServerUsername')
    localStorage.removeItem('device-details-param')
    localStorage.removeItem('vue-admin-xhb')
    localStorage.removeItem('curr-device-info')
    localStorage.removeItem('curr-device-dtc')
  },
  resetAccessToken({ commit }) {
    commit('setPermissions', [])
    commit('setAccessToken', '')
    removeAccessToken()
  },
}
export default { state, getters, mutations, actions }
