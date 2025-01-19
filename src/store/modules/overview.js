/**
 *
 * @description 选择电站机状态管理
 */

const state = () => ({
  plantId: '',
  plantInfo: {},
  plantList: [],
})
const getters = {
  getPlantId: (state) => state.plantId,
  getPlantInfo: (state) => state.plantInfo,
  getPlantList: (state) => state.plantList
}
const mutations = {
  setPlantId(state, plantId) {
    state.plantId = plantId
  },
  setPlantInfo(state, plantInfo) {
    state.plantInfo = plantInfo
  },
  setPlantList(state, plantList) {
    state.plantList = plantList;
  },
}
const actions = {
  setPlantId({ commit }, plantId) {
    commit('setPlantId', plantId)
  },
  setPlantInfo({ commit }, plantInfo) {
    commit('setPlantInfo', plantInfo)
  },
  setPlantList({ commit }, plantList) {
    commit('setPlantList', plantList)
  },
}
export default { state, getters, mutations, actions }
