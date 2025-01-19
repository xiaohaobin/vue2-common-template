/**
 * 
 * @description 代码生成机状态管理
 */

const state = () => ({
  srcCode: '',
   //el-table 表格样式配置相关
  tableStyleConfig:{
    "header-cell-style":{padding:'12.5px 12.5px',backgroundColor:'#f1f2ef',border:'none',fontSize:'16px',},
    "cell-style":{border:'none',fontSize:'16px',padding:'14px 14px',},    
  },
  maxHeight:572,

})
const getters = {
  srcTableCode: (state) => state.srcCode,
  getTableStyleConfig(state){
    return state.tableStyleConfig
  },
  getTableMaxHeight(state){
    return state.maxHeight
  }
}

const mutations = {
  setTableCode(state, srcCode) {
    state.srcCode = srcCode
  },
}
const actions = {
  setTableCode({ commit }, srcCode) {
    commit('setTableCode', srcCode)
  },
}
export default { state, getters, mutations, actions }
