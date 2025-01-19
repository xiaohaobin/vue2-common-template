

import {getPlantBasicList} from '@/api/plant'
import i18n from '@/i18n'

export const deviceAndPlantMixins = {   
    data() {
      return {
        plantList:[],       
        currFirstActive:null,
        deviceTypeTabList:[
          {label:i18n.t('device_collector') , value:'datalog', detailsPageRouterPath:"datalogDetails", detailsPageRouterName:"DatalogDetails",  active:false, show:true,uniqueParamVar:'datalogParam',
          type:'datalog',totalMapKey:'datalog',langKey:'device_collector'},         
          {label:i18n.t('inverter_n_ser'), value:['inv','tlx','max'], detailsPageRouterPath:"inverterDetails", detailsPageRouterName:"InverterDetails", deviceType:[16,22,18], 
          deviceTypeName: ['inv','tlx','max'], active:false, show:true,uniqueParamVar:'invParam',type:'all_inv',totalMapKey:'inverter',langKey:'inverter_n_ser'},
          {label:i18n.t('device_storage'), value:['mix','wit','spa','sph'], detailsPageRouterPath:"storageDetails", detailsPageRouterName:"StorageDetails", deviceType: [17,218,19], deviceTypeName: ['mix','wit','spa','sph'], active:false, show:true,
          uniqueParamVar:'storageParam',type:'all_storage',totalMapKey:'storage',langKey:'device_storage'},
          {label:i18n.t('battery_n_ser'), value:['bdcbat','ark'], detailsPageRouterPath:["batteryDetails","BMDetails"], detailsPageRouterName:["BatteryDetails","BMDetails"], deviceType: [57, 72], 
          deviceTypeName: ["bdcBat","ark"], active:false, show:true,uniqueParamVar:'bdcParam',type:'bdcbat',totalMapKey:'bdcbat',langKey:'battery_n_ser'},
          {label:i18n.t('device_meter'), value:'ammeter', detailsPageRouterPath:"meterDetails",  detailsPageRouterName:"MeterDetails", deviceType: 64, deviceTypeName: "meter", 
          active:false, show:true,uniqueParamVar:'meterParam',type:'ammeter',totalMapKey:'ammeter', langKey:'device_meter'},
          {label:i18n.t('XgzSAuDc_ojPnPSHj_xqWOW'), value:'env', detailsPageRouterPath:"envDetails",  detailsPageRouterName:"EnvDetails",  active:false, show:true,uniqueParamVar:'envParam',type:'env'},          
          {label:i18n.t('cdp_Charging_pile_n_ser'), value:'chargingPile',detailsPageRouterPath:"chargingPileDetails",  detailsPageRouterName:"ChargingPileDetails", active:false, show:true,
          uniqueParamVar:'chargingPileParam',type:'chargingPile'},
          {label:i18n.t('FDojPJZP_xjcJDZJx_DPsBq'), value:'portable',detailsPageRouterPath:"portableDetails",  detailsPageRouterName:"PortableDetails", active:false, show:true,uniqueParamVar:'portableParam',
          type:'portable',langKey:'FDojPJZP_xjcJDZJx_DPsBq'},          
          {label:'GroBoost', value:'gro_boost', detailsPageRouterPath:"GroboostDetails", detailsPageRouterName:"GroboostDetails",  deviceType: 69, deviceTypeName: "boost",type:'gro_boost',
          active:false, show:true,uniqueParamVar:'boostParam'},
          {label:i18n.t('HbbmULRl_vGMBYtIg_VqWKW'), value:'noah', detailsPageRouterPath:"noahDetails", detailsPageRouterName:"NoahDetails",  deviceTypeName: "noah",active:false, show:true,uniqueParamVar:'noahParam',
          type:'noah', langKey:'HbbmULRl_vGMBYtIg_VqWKW'},
          {label:i18n.t('FLWdxhDg_pFPkwYUY_VrzQn'), value:'groplug', detailsPageRouterPath:"groplugDetails", detailsPageRouterName:"groplugDetails",  deviceTypeName: "groplug",active:false, show:true,
          uniqueParamVar:'groplugParam',type:'groplug', langKey:'FLWdxhDg_pFPkwYUY_VrzQn'},
          // {label:'混储一体机', value:'mix', detailsPageRouterPath:"inverterDetails", detailsPageRouterName:"InverterDetails",  deviceType: 17, deviceTypeName: "mix",active:false, show:true,},
        
        ],
      };
    },
    computed:{
     
      uniqueParamVar(){
        return {
          // 采集器特定参数
          datalogParam:[//暂无 
            {label:i18n.t('EOxUWufd_nRPlLscM_zXrnt'), field: 'ipPort', labelLangKey:'EOxUWufd_nRPlLscM_zXrnt'},//'IP地址和端口'
            {label:i18n.t('sfCEMZJD_nhZUNhdt_AOcJg'), field: 'interval',labelLangKey:'sfCEMZJD_nhZUNhdt_AOcJg'},//'数据更新间隔'
            {label:i18n.t('firmware_version'), field: 'firmwareVersion',labelLangKey:'firmware_version'},
          ],
          // 逆变器特定参数
          invParam:[
            {label: i18n.t('rated_power') + '(W)', field: 'nominalPower', align: 'right' ,labelLangKey:'rated_power', unit:'W'},
            {label: i18n.t('ZZcNrTwh_iKyOnGXH_HYpoG') + '(W)', field: 'pac', align: 'right',labelLangKey:'ZZcNrTwh_iKyOnGXH_HYpoG', unit:'W'},//暂无
            {label: i18n.t('power_generation_today_n_ser') + '(kWh)', field: 'eToday', align: 'right',labelLangKey:'power_generation_today_n_ser', unit:'kWh'},
            {label: i18n.t('total_power_generate') +'(kWh)', field: 'eTotal', align: 'right',labelLangKey:'total_power_generate', unit:'kWh'},
          ],
          // 储能机特定参数
          storageParam:[
            {label:i18n.t('rated_power') + '(W)', field: 'nominalPower', align: 'right',labelLangKey:'rated_power', unit:'W'},
            {label:i18n.t('ZZcNrTwh_iKyOnGXH_HYpoG') + '(W)', field: 'pac', align: 'right',labelLangKey:'ZZcNrTwh_iKyOnGXH_HYpoG', unit:'W'},//暂无
            {label:i18n.t('power_generation_today_n_ser') + '(kWh)', field: 'eToday', align: 'right',labelLangKey:'power_generation_today_n_ser', unit:'kWh'},
            {label: i18n.t('total_power_generate') +'(kWh)', field: 'eTotal', align: 'right',labelLangKey:'total_power_generate', unit:'kWh'},
            {label:i18n.t('DBcHBdyE_bwVZrucp_TXmso'), field: 'batSn',labelLangKey:'DBcHBdyE_bwVZrucp_TXmso'},//电池序列号
          ],
          // 电池特定参数
          bdcParam:[
            {label:'SOC', field: 'soc', align: 'right' },
            {label: i18n.t('rated_capacity') + '(kWh)', field: 'ratedEnergy', align: 'right' ,labelLangKey:'rated_capacity', unit:'kWh'},
            {label: i18n.t('battery_throughput_total') + '(kWh)', field: 'dischargeTotal', align: 'right' ,labelLangKey:'battery_throughput_total', unit:'kWh'},//电池总吞吐量
            {label: i18n.t('monitor_software_version'), field: 'monitorVersion' ,labelLangKey:'monitor_software_version'},
            {label:i18n.t('UZGDphFg_oFeaaTGo_DGRGn'), field: 'dspVersion' ,labelLangKey:'UZGDphFg_oFeaaTGo_DGRGn'},
          ],
          // 电表特定参数
          meterParam:[
            {label: i18n.t('power_factor'),langKey:'power_factor', field: 'powerFactor' ,labelLangKey:'power_factor'},//功率因数
            {label: i18n.t('active_power') + '(W)', field: 'activePower', align: 'right'  ,labelLangKey:'active_power', unit:'W'},
            {label: i18n.t('HNGGHFKx_nLjHQqVS_sRgoQ') + '(kWh)', field: 'activeEnergy', align: 'right' ,labelLangKey:'HNGGHFKx_nLjHQqVS_sRgoQ', unit:'kWh'},
            {label: i18n.t('HLcqHRFv_HqdbkAyB_WVmpw') + '(KvarH)', field: 'reactiveEnergy', align: 'right' ,labelLangKey:'HLcqHRFv_HqdbkAyB_WVmpw', unit:'KvarH'},
            {label: i18n.t('IWtZobRU_CbZzFsZh_DkeFX'),  field: 'address' ,labelLangKey:'IWtZobRU_CbZzFsZh_DkeFX'},
          ],
          // 环境检测仪特定参数
          envParam:[//暂无
            {label: i18n.t('poKoiLRQ_KnMjwvFr_yyCtG') +'(M/S)', field: 'windSpeed', align: 'right' ,labelLangKey:'poKoiLRQ_KnMjwvFr_yyCtG', unit:'M/S'},
            {label: i18n.t('cavcHmvW_PJBtOLnx_MtXDs') + '(°)', field: 'windDirection', align: 'right' ,labelLangKey:'cavcHmvW_PJBtOLnx_MtXDs', unit:'°'},
            {label: i18n.t('UThSwMKy_cWpZvWSY_ULpzP') + '(%)', field: 'humidity', align: 'right' ,labelLangKey:'UThSwMKy_cWpZvWSY_ULpzP', unit:'%'},
            {label: i18n.t('GnFkJJiK_tXHdmhFd_ZyAjz') + '(W/㎡)', field: 'SunshineIntensity', align: 'right' ,labelLangKey:'GnFkJJiK_tXHdmhFd_ZyAjz', unit:'W/㎡'},
            {label: i18n.t('OXtzJZNK_ipeHPmYY_gaLgq') + '(℃)', field: 'temperature', align: 'right' ,labelLangKey:'OXtzJZNK_ipeHPmYY_gaLgq', unit:'℃'},
            {label: i18n.t('rvDGhcez_gKtiCVai_ibFec') + '(℃)', field: 'PanelBackTemperature', align: 'right' ,labelLangKey:'rvDGhcez_gKtiCVai_ibFec', unit:'℃'},
            {label: i18n.t('DkNfRlrN_AmCngmaV_ewZTU') + '(kWh)', field: 'InsolationAmount', align: 'right' ,labelLangKey:'DkNfRlrN_AmCngmaV_ewZTU', unit:'kWh'},
            {label: i18n.t('uPClZvPn_YgubxIvi_kCjQN') + '(MJ/㎡)', field: 'CumulativeRadiation', align: 'right' ,labelLangKey:'uPClZvPn_YgubxIvi_kCjQN', unit:'MJ/㎡'},//当日累计辐射
            {label: i18n.t('IWtZobRU_CbZzFsZh_DkeFX'),  field: 'address' ,labelLangKey:'IWtZobRU_CbZzFsZh_DkeFX'},
          ],
          // 充电桩特定参数
          chargingPileParam:[//暂无
            {label: i18n.t('HPIzMKGF_RlDGsCzc_NFLCQ') + '(kWh)', field: 'todayChargingCapacity', align: 'right' ,labelLangKey:'HPIzMKGF_RlDGsCzc_NFLCQ', unit:'kWh'},//今日充电量
            {label: i18n.t('ZhaoUaWV_FiXdfxTO_TTrRV') + '(kWh)', field: 'totalChargingCapacity', align: 'right' ,labelLangKey:'ZhaoUaWV_FiXdfxTO_TTrRV', unit:'kWh'}, //累计充电量
            {label: i18n.t('aeZdxSwq_eXXmhCiX_evfCc') + '(V)', field: 'CurrentVoltage', align: 'right' ,labelLangKey:'aeZdxSwq_eXXmhCiX_evfCc', unit:'V'},//当前电压
            {label: i18n.t('lpWswBgH_CxHRkWgP_wPUOL') + '(A)', field: 'currentCurrent', align: 'right' ,labelLangKey:'lpWswBgH_CxHRkWgP_wPUOL', unit:'A'},//当前电流
            {label: i18n.t('uOXHQNfc_ulbCEtCl_yVnUk'), field: 'gunNumber', align: 'right' ,labelLangKey:'uOXHQNfc_ulbCEtCl_yVnUk'},//枪数
            {label:i18n.t('rated_power') + '(W)', field: 'RatedPower', align: 'right' ,labelLangKey:'rated_power', unit:'W'},
          ],
          // 便携式电源特定参数
          portableParam:[],
          // groBoost特定参数
          boostParam:[//暂无
            {label:i18n.t('bSndrBQo_hJTkazIC_bPdKU'), field: 'SoftwareVersion' ,labelLangKey:'bSndrBQo_hJTkazIC_bPdKU'},
            {label: i18n.t('duSPfLFz_rxtoaMaM_MVjog') + '(kWh)', field: 'todayElectricityConsumption', align: 'right' ,labelLangKey:'duSPfLFz_rxtoaMaM_MVjog', unit:'kWh'},//今日用电量
            {label: i18n.t('total_use_energy') + '(kWh)', field: 'totalElectricityConsumption', align: 'right' ,labelLangKey:'total_use_energy', unit:'kWh'},//总用电量
            {label: i18n.t('power_n_ser') + '(W)', field: 'pac', align: 'right' ,labelLangKey:'power_n_ser', unit:'W'},//功率
            {label: i18n.t('IWtZobRU_CbZzFsZh_DkeFX'),  field: 'address' ,labelLangKey:'IWtZobRU_CbZzFsZh_DkeFX'},
          ],
          // 阳台储能特定参数
          noahParam:[//暂无
            {label: i18n.t('PV_power_FHH_n_ser') + '(W)', field: 'pac', align: 'right' ,labelLangKey:'PV_power_FHH_n_ser', unit:'W'},//光伏功率
            {label: i18n.t('oJDueIHQ_xFfYtkQf_IzYBy'), field: 'BUCKOutputPower' ,labelLangKey:'oJDueIHQ_xFfYtkQf_IzYBy'},//'BUCK输出功率'
            {label:'SOC', field: 'soc' ,},
            {label: i18n.t('total_power_generate') +'(kWh)', field: 'TotalPower', align: 'right' ,labelLangKey:'total_power_generate', unit:'kWh'},
            {label: i18n.t('bSndrBQo_hJTkazIC_bPdKU'), field: 'SoftwareVersion' ,labelLangKey:'bSndrBQo_hJTkazIC_bPdKU'},
          ],
          // 智能插座特定参数
          groplugParam:[//暂无
            {label:i18n.t('ZZcNrTwh_iKyOnGXH_HYpoG') + '(W)', field: 'pac', align: 'right' ,labelLangKey:'ZZcNrTwh_iKyOnGXH_HYpoG', unit:'W'},
            {label:i18n.t('lpWswBgH_CxHRkWgP_wPUOL') + '(A)', field: 'currentCurrent', align: 'right' ,labelLangKey:'lpWswBgH_CxHRkWgP_wPUOL', unit:'A'},//当前电流
            {label:i18n.t('aeZdxSwq_eXXmhCiX_evfCc') + '(V)', field: 'CurrentVoltage', align: 'right' ,labelLangKey:'aeZdxSwq_eXXmhCiX_evfCc', unit:'V'},
            {label:i18n.t('duSPfLFz_rxtoaMaM_MVjog') + '(kWh)', field: 'todayElectricityConsumption', align: 'right' ,labelLangKey:'duSPfLFz_rxtoaMaM_MVjog', unit:'kWh'},//今日用电量
            {label: i18n.t('grupmMgu_asZXjZEl_TboIO') + '(kWh)', field: 'totalElectricityConsumption', align: 'right' ,labelLangKey:'grupmMgu_asZXjZEl_TboIO', unit:'kWh'},//累计用电量
            {label:i18n.t('bSndrBQo_hJTkazIC_bPdKU'), field: 'SoftwareVersion' ,labelLangKey:'bSndrBQo_hJTkazIC_bPdKU'},
          ]
        }
      },
    },
    async created() {

    },
    mounted() {},
    methods:{
        //初始化电站列表
        async initPlantList(){
          this.plantList = await this.$store.getters['common/getPlantList'];
          if(!(this.plantList && this.plantList.length > 0)){
            let res = await getPlantBasicList();
            this.plantList = res.data;         
          }
          
        },
        /**
         * 根据设备类型表，匹配tab表中的value，并修改tab表中item的show值
         * @param {Array} param 
         * */ 
        resetTabListItemShowByParam(param){
          let hasSetFirst = false;
          this.deviceTypeTabList.forEach((item)=>{
            item.show = this.isOnList(item.value, param, item.type);
            if(item.show && !hasSetFirst){//判断第一个
              item.active = true;
              hasSetFirst = true;
              this.currFirstActive = item;
            }else{
              item.active = false;
            }
            // if(item.value.includes(param[0])){//判断第一个
            //   item.active = true;
            //   this.currFirstActive = item;
            // }else{
            //   item.active = false;
            // }           
           
          });
          
        },
        /**
         * 判断后端返回设备类型是否在deviceTypeTabList中
         * @param {String} value deviceTypeTabList子项item值
         * @param {Array} list 后端返回设备类型列表
         * @param {String} type 设备从属大类值，一般针对逆变器，储能机
         * */ 
        isOnList(value,list, type){
          if(typeof value == 'string'){
            return list.includes(value);
          }else if(typeof value == 'object'){
            let b = false;
            for (let index = 0; index < value.length; index++) {
              const element = value[index];
              if(list.includes(element)){
                b = true;
                break;
              }
            }
            if(!b) b = list.includes(type);//针对逆变器，储能机大类判断
            return b;
          }
        },
        getCurrFirstActive(type){
          if(type){
            let list = this.deviceTypeTabList.filter((item)=>{
              if(type == item.type) return item;
            });
            return list[0]
          }else{
            return this.currFirstActive
          }
          
        },
        setCurrActive(type){
          this.deviceTypeTabList.forEach((item)=>{     
            if(type == item.type){
              item.active = true;
              this.currFirstActive = item;
            }else{
              item.active = false;
            }
           
          });
        },
        // 根据设备大类型返回对应特有字段列表
        getUniqueParamVar(type){          
          let item = this.getCurrFirstActive(type);
          if(!item) return [];
          console.log(type,item,"type,item")
          let key = item.uniqueParamVar;
          return this.uniqueParamVar[key];
        },
        //根据label，labelLangKey，unit获取对应国际化翻译词条
       getLabelByI18n(item){
          if(item.labelLangKey){
            return this.$t(item.labelLangKey) + (item.unit ? "("+item.unit+")" : '');
          }else{
            return item.label
          }
       },
    }
}