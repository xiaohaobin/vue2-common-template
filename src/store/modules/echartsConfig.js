/**
 * 
 * @description echarts公用配置管理
 */
import * as echarts from 'echarts';
import {randomColor} from '@/utils/index'
const {
  colorList
} = require('@/config')

const state = () => ({
  srcCode: '',
  colorList,//颜色表
})
const getters = {
  getColorList(state){
    return state.colorList
  }, 
  /**
   * 根据公共颜色列表某索引，返回折线区域图渐变色变量配置
   * @param {Number} n 颜色表某颜色索引
   * @param {String} diyColor
   * 
  */
  getAreaStyleBySort:(state) => (n,diyColor) =>{
    let color = state.colorList[n];
    if(diyColor) color = diyColor;//用自定义颜色
    if(color === undefined) color = randomColor().toLocaleLowerCase();
    return  {
      opacity: 0.8,
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color,
        },
        {
          offset: 1,
          color: 'rgb(255, 255, 255)'
        }
      ]),
    };
    // if(color === undefined){
    //   //随机生成颜色
    //   color = randomColor().toLocaleLowerCase();
    //   if(state.colorList.includes(color)){
    //     return this.getters.getAreaStyleBySort(n);
    //   }
    // }   
    // return this.getters.getAreaStyleByColor(color);
  },
  /**
   * 根据公共颜色列表某索引，返回折线区域图渐变色变量配置
   * @param {String} color
   * 
  */
  getAreaStyleByColor:(state) => (color) =>{
    return {
      opacity: 0.8,
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        {
          offset: 0,
          color,
        },
        {
          offset: 1,
          color: 'rgb(255, 255, 255)'
        }
      ]),
    }
  },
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
