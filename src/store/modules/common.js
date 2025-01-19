/**
 * 
 * @description 
 */

import Vue from 'vue'
import i18n from '@/i18n'

import { getPlantBasicList } from '@/api/plant'
import {getRegionMap,  getPriceMapByOctopus} from '@/api/intelligent'

const state = () => ({
  plantList: [],
  plantListHasQuery:false,
  currPlant: {},
  deviceTypeList: [//设备类型列表  value代表的是查询条件，deviceTypeName代表的是类型名（入库的值）；deviceType代表的是类型编码（已入库）
    // {labelLangKey:'', label:'全部', value:''},
    {labelLangKey:'device_collector', label:i18n.t('device_collector'), value:'datalog', detailsPageRouterPath:"datalogDetails", detailsPageRouterName:"DatalogDetails",  bigTypeName:i18n.t('device_collector'), iconHref:'#caijiqi',},
    {labelLangKey:'inverter_n_ser', label:'逆变器(TLX)', value:'tlx', detailsPageRouterPath:"inverterDetails", detailsPageRouterName:"InverterDetails", deviceType: 22, deviceTypeName: "tlx", bigTypeName:i18n.t('inverter_n_ser'), iconHref:'#nibianqi-fci42j8a',},
    {labelLangKey:'inverter_n_ser', label:'逆变器(MAX)', value:'max', detailsPageRouterPath:"inverterDetails", detailsPageRouterName:"InverterDetails", deviceType: 18, deviceTypeName: "max", bigTypeName:i18n.t('inverter_n_ser'), iconHref:'#nibianqi-fci42j8a',},
    {labelLangKey:'inverter_n_ser', label:'逆变器(INV)', value:'inv', detailsPageRouterPath:"inverterDetails", detailsPageRouterName:"InverterDetails", deviceType: 16, deviceTypeName: "inv", bigTypeName:i18n.t('inverter_n_ser'), iconHref:'#nibianqi-fci42j8a',},
    {labelLangKey:'battery_n_ser', label:i18n.t('battery_n_ser'), value:'bdcbat', detailsPageRouterPath:"batteryDetails", detailsPageRouterName:"BatteryDetails", deviceType: 57, deviceTypeName: "bdcBat", bigTypeName:i18n.t('battery_n_ser'), iconHref:'#dianchi-fci2bd8d',},
    {labelLangKey:'mPBFbuKT_NznnDREd_vPuuU', label:'电池模块（BM）', value:'ark', detailsPageRouterPath:"BMDetails", detailsPageRouterName:"BMDetails", deviceType: 72, deviceTypeName: "ark", bigTypeName:i18n.t('mPBFbuKT_NznnDREd_vPuuU'), iconHref:'#dianchimokuai',},
    {labelLangKey:'cdp_Charging_pile_n_ser', label:i18n.t('cdp_Charging_pile_n_ser'), value:'chargingPile',detailsPageRouterPath:"chargingPileDetails",  detailsPageRouterName:"ChargingPileDetails", bigTypeName:i18n.t('cdp_Charging_pile_n_ser'), iconHref:'#chongdianzhuang',},
    {labelLangKey:'device_meter', label:i18n.t('device_meter'), value:'ammeter', detailsPageRouterPath:"meterDetails",  detailsPageRouterName:"MeterDetails", deviceType: 64, deviceTypeName: "meter", bigTypeName:i18n.t('device_meter'), iconHref:'#dianbiao',},
    {labelLangKey:'XgzSAuDc_ojPnPSHj_xqWOW', label:i18n.t('XgzSAuDc_ojPnPSHj_xqWOW'), value:'env', detailsPageRouterPath:"envDetails",  detailsPageRouterName:"EnvDetails",  bigTypeName:i18n.t('XgzSAuDc_ojPnPSHj_xqWOW'), iconHref:'#huanjingjianceyi',},
    { label:'GroBoost', value:'gro_boost', detailsPageRouterPath:"GroboostDetails", detailsPageRouterName:"GroboostDetails",  deviceType: 69, deviceTypeName: "boost", bigTypeName:'GroBoost', iconHref:'#Groboost',},
    {labelLangKey:'device_storage', label:'混储一体机', value:'mix', detailsPageRouterPath:"storageDetails", detailsPageRouterName:"StorageDetails",  deviceType: 17, deviceTypeName: "mix", bigTypeName:i18n.t('device_storage'), iconHref:'#chunengji-fci42jb8',},
    {labelLangKey:'device_storage', label:'商业储能机', value:'wit', detailsPageRouterPath:"storageDetails", detailsPageRouterName:"StorageDetails",  deviceType: 218, deviceTypeName: "wit", bigTypeName:i18n.t('device_storage'), iconHref:'#chunengji-fci42jb8',},
    {labelLangKey:'device_storage', label:'SPA储能机', value:'spa', detailsPageRouterPath:"storageDetails", detailsPageRouterName:"StorageDetails",  deviceType: 19, deviceTypeName: "spa", bigTypeName:i18n.t('device_storage'), iconHref:'#chunengji-fci42jb8',},
    {labelLangKey:'device_storage', label:'商业储能机', value:'wis', detailsPageRouterPath:"storageDetails", detailsPageRouterName:"StorageDetails",  deviceType: '', deviceTypeName: "wis", bigTypeName:i18n.t('device_storage'), iconHref:'#chunengji-fci42jb8',},
    {labelLangKey:'device_storage', label:'SPH储能机', value:'sph', detailsPageRouterPath:"storageDetails", detailsPageRouterName:"StorageDetails",  deviceType: '', deviceTypeName: "sph", bigTypeName:i18n.t('device_storage'), iconHref:'#chunengji-fci42jb8',},
  ],
  invAndStorageTypeList:['inv', 'max', 'tlx', 'mix','wit','spa','wis','sph'],//可以根据类型查询的详细信息类型类别
  deviceStatusList:[//设备连接状态表
    {txt: i18n.t('online_n_ser'),status:1,color:'#50941C', className:'base-status-online', langKey:'online_n_ser'},
    {txt: i18n.t('offline_n_ser'),status:-1,color:'rgba(0, 0, 0, 0.55)' , className:'base-status-outline' , langKey:'offline_n_ser'},
    {txt: i18n.t('warning_status'),status:3,color:'#ff6700' , className:'base-status-fault',  langKey:'warning_status'},
  ],
  princeSourceParams: {},//电价来源参数
  princeSourceParamsHasQuery:false,//电价来源参数是否请求
  priceMapForOctopus:{},//Octopus取电馈电参数
  priceMapForOctopusHasQuery:false,//Octopus取电馈电参数是否请求
})
const getters = {
  getPlantList(state){
    return state.plantList
  },
  getCurrPlant(state){
    return state.currPlant
  },
  getDeviceTypeList(state){
    return state.deviceTypeList
  },
  getDeviceStatusList(state){
    return state.deviceStatusList
  },
  getInvAndStorageTypeList(state){
    return state.invAndStorageTypeList
  },
  //根据状态获取
  getItemByDeviceStatusListAndStatus:(state) => (status) =>{
    let items = state.deviceStatusList.filter((item)=>{
      if(item.status == status) return item;
    });
    return items[0]
  },
  getPrinceSourceParams(state){
    return state.princeSourceParams
  },
  getPriceMapForOctopus(state){
    return state.priceMapForOctopus
  },
  hasGetAllData(state){
    return state.plantListHasQuery && state.princeSourceParamsHasQuery && state.priceMapForOctopusHasQuery
  },
  hasGetPlantListData(state){
    return state.plantListHasQuery
  }
}
const mutations = {
  async getPlantBasicList(state){
    let res = await getPlantBasicList();
    state.plantList = res.data;
    state.plantListHasQuery = true;
    return res.data
  },
  async getRegionMap(state){
    let res = await getRegionMap();
    state.princeSourceParams = res.data;
    state.princeSourceParamsHasQuery = true;
    return res.data
  },
  async getPriceMapByOctopus(state){
    let res = await getPriceMapByOctopus();
    state.priceMapForOctopus = res.data;
    state.priceMapForOctopusHasQuery = true;
    return res.data
  },  
  setPlantList(state,list){
    state.plantList = list;
  },
  setCurrPlant(state,oPlant){
    state.currPlant = oPlant;
    return oPlant
  },
  setCurrPlantByPlantId(state,plantId){
    let c = state.plantList.filter((item)=>{
      return item.id === plantId
    });
    if(c.length > 0) {
      state.currPlant = c[0];
    }
    return c[0]
  },
}
const actions = {
  getPlantBasicList({ commit }) {
    commit('getPlantBasicList')
  },
  getRegionMap({ commit }) {
    commit('getRegionMap')
  },
  getPriceMapByOctopus({ commit }) {
    commit('getPriceMapByOctopus')
  },
  setPlantList({ commit },list) {
    commit('setPlantList',list)
  },
  setCurrPlant({ commit },oPlant) {
    commit('setCurrPlant',oPlant)
  },
  async setCurrPlantByPlantId({ commit },plantId) {
    let c = await commit('setCurrPlantByPlantId',plantId)
    commit('setCurrPlant',c);
  },
}
export default { state, getters, mutations, actions }
