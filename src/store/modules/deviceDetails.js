/**
 * 
 * @description 代码生成机状态管理
 */

const state = () => ({
  deviceInfo:{},

})
const getters = {
  getDeviceInfo(state){
    return state.deviceInfo
  }
}

const mutations = {
  setDeviceInfo(state, params){
    let p = localStorage.getItem('device-details-param');
    p = p ? JSON.parse(p) : {};
    state.deviceInfo = params || p;
  },
  //设置设备详情中设备信息的sn字段
  setSnByDeviceInfo(state, infoList){
    infoList.forEach((item,index)=>{
      if(item.field == 'sn'){
        item.value = state.deviceInfo.sn || state.deviceInfo.label;
      }
    });
  }
}
const actions = {
  setDeviceInfo({ commit }, params){
    commit('setDeviceInfo', params)
  },
  setSnByDeviceInfo({ commit }, infoList){
    commit('setSnByDeviceInfo', infoList)
  },
}
export default { state, getters, mutations, actions }
