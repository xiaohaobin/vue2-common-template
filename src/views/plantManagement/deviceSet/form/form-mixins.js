

import i18n from '@/i18n'
import { MD5 } from '@/utils/MD5'
import {advancedSettingMixins} from '@/views/plantManagement/deviceSet/form/mixinModule/advancedSetting'
import {normalSettingMixins} from '@/views/plantManagement/deviceSet/form/mixinModule/normalSetting'

// src\views\plantManagement\deviceSet\form\mixinModule\index.js
import DeviceUtilsAndLib from '@/views/plantManagement/deviceSet/form/mixinModule/index'


let DeviceUtilsAndLibFn = new DeviceUtilsAndLib()
let f = DeviceUtilsAndLibFn.getFileName();
let dtc = DeviceUtilsAndLibFn.getItemDtcByParam();

const {
  normalSettingMixins2, advancedSettingMixins2,
} = require(`@/views/plantManagement/deviceSet/form/mixinModule/dtcProtocol/${f}.js`).default



function getRes(s){
  return (typeof s == 'function' ? s() : s)
}

// 获取混入实例
function getMixinsVue(){
  let op = {
    data(){
      return {
        normalOptions:normalSettingMixins2.normalOptions ? getRes(normalSettingMixins2.normalOptions) : normalSettingMixins.normalOptions,
        normalRadioOptions:normalSettingMixins2.normalRadioOptions ? getRes(normalSettingMixins2.normalRadioOptions) : normalSettingMixins.normalRadioOptions,
        advancedOptions:advancedSettingMixins2.advancedOptions ? getRes(advancedSettingMixins2.advancedOptions) : advancedSettingMixins.advancedOptions,
        advancedRadioOptions:advancedSettingMixins2.advancedRadioOptions ? getRes(advancedSettingMixins2.advancedRadioOptions) : advancedSettingMixins.advancedRadioOptions,
      }
    },  
    watch:{
    
    },
    computed:{},  
    created() {
     
     },
     mounted() {},
     methods: {}
  };
  return op
}

export const mixins = {
    mixins:[getMixinsVue(normalSettingMixins,advancedSettingMixins)],
    // mixins:[advancedSettingMixins, normalSettingMixins],
    data() {
      return {
        commonFileName:f,
        commonDTC:dtc,
        radioLabelColSpan:8,
        radioLabelColSpan2:9,
        formItemColSpan:9,
        formItemUnitColSpan:1,
        formItemRangeColSpan:3,
        tableStyleConfig:{
          "header-cell-style":{padding:'4.5px 12.5px',backgroundColor:'#f1f2ef',border:'none',fontSize:'14px',},
          "cell-style":{border:'none',fontSize:'16px',padding:'8px 14px 8px',},    
        },
        commonPickerOptions:{
          start: '00:00',
          step: '00:01',
          end: '23:59'
        },
        dialogPickerOptions:{
          disabledDate: (time) => {
            return time.getTime() > Date.now()
          },
        },   
        /**
         * @param {Object} fieldVar 组件主要表单配置变量，包含下拉框表单列表群组变量selectVar， 寄存器表单群组列表配置变量radioVar
         * */ 
        componentsTypeListConfig:[
          {id:1, name:this.$t('common_setting'), nameLangKey:'common_setting', active:true, refName:'normalSettingDOM',fieldVar:{
            selectVar:'normalOptions',
            radioVar:'normalRadioOptions',
          }},
          // {id:2, name:"电池设置", active:false, refName:'batterySettingDOM'},
          // {id:3, name:"安规设置", active:false, refName:'regioSettingDOM',hide:true,},
          // {id:4, name:"并离网参数设置", active:false, refName:'onGridSettingDOM'},
          // {id:5, name:"防逆流设置", active:false, refName:'antiBackflowSettingDOM'},
          // {id:6, name:"并机参数设置", active:false, refName:'parallelSettingDOM',hide:true,},
          // {id:7, name:"关键参数设置", active:false, refName:'mainParamsSettingDOM',hide:true,},
          {id:8, name:this.$t('enUfcXYp_DXVYWaIQ_QoJGt'), active:false, refName:'advancedSettingDOM',fieldVar:{
            selectVar:'advancedOptions',
            radioVar:'advancedRadioOptions',
          }},
          
        ]     
      };
    },
    watch:{
    
    },
    computed: {
      commonEnableOptions(){
        return [
          {value:1, label: this.$t('bwWZeLSf_PNWuzKWj_xrEAq'), "labelLangKey": "bwWZeLSf_PNWuzKWj_xrEAq",},
          {value:0, label: this.$t('XnrAYgwL_AcNHNTJy_ncJux'), "labelLangKey": "XnrAYgwL_AcNHNTJy_ncJux",},
        ]
      }, 
      showOptions(){
        return [
          {value:1, label:this.$t('toBfBVkS_ubnHOmHP_sBwJm')},
          {value:0, label:this.$t('FEtAYspx_xwjDglyT_FtQuf')},
        ]
      }, 
      // 能量管理日类型表
      dayTypeOptions(){
        return [
          {value:0, label:this.$t('veckqjUs_JcKyoyAS_HLpEk')},
          {value:1, label:this.$t('VMBcrvrP_XJNkSmDQ_LNMaX')},
          {value:2, label:this.$t('QXRhsEhQ_GWIUofbd_Pihds')},
        ]
      },
      // 能量管理优先级模式表
      priorityTypeOptions(){
        if(this.isOnRangeDtc(5600,5699)){
          return [
            {value:0, label:this.$t('load_first_n_ser')},
            {value:4, label:this.$t('bat_first_n_ser')},
            {value:8, label:this.$t('grid_first_n_ser')},
            {value:12, label:this.$t('vrsEBlwH_gyVPGsTQ_imiWI')},
            {value:1, label: this.$t('Nfcpcgun_ZhsxxueZ_mpjxv')},
            {value:5, label:'PTO'},
            {value:13, label: this.$t('grid_first_n_ser') + '(ECO)'},
          ];
        }
        return [
          {value:0, label:this.$t('load_first_n_ser')},//load_first_n_ser
          {value:1, label:this.$t('bat_first_n_ser')},
          {value:2, label: this.$t('grid_first_n_ser')},
          {value:3, label: this.$t('vrsEBlwH_gyVPGsTQ_imiWI')},
          {value:4, label: this.$t('Nfcpcgun_ZhsxxueZ_mpjxv')},
          {value:5, label:'PTO'},
          {value:6, label: this.$t('fnrVlJFf_YXwHhFHg_PQMtv')},
          {value:7, label: this.$t('pUXwnbLQ_JSgwuApJ_ZEkgJ')},
        ]
      },
      currDeviceDtc(){
        return localStorage.getItem('curr-device-dtc');
      }
    },
    created() {
     
    },
    mounted() {},
    methods: {
      //根据dtc范围判断当前设备dtc是否在范围内
      isOnRangeDtc(min=0,max=10000){
        return (this.currDeviceDtc >= min && this.currDeviceDtc <= max)
      },
      getMD5Id(id){
        return MD5(id || (+new Date()) );
      },
      getLabelByI18n(registerConfigItem){
        return registerConfigItem.labelLangKey ? this.$t(registerConfigItem.labelLangKey) : registerConfigItem.label
      },
      getNoticeByI18n(registerConfigItem){
        return registerConfigItem.noticeLangKey ? this.$t(registerConfigItem.noticeLangKey) : registerConfigItem.notice
      },
      getPlaceholderByI18n(registerConfigItem){
        return (registerConfigItem.placeholderLangKey ? this.$t(registerConfigItem.placeholderLangKey) : registerConfigItem.placeholder) || this.$t('input_hint');
      },
      /**
       * 获取数组输入框min属性值
       * @param {*} item {min:5, max:100, containMin:true,containMax:true, bigType:3, magnification:1, defaultValue:100, verify:true,},
       * */      
      getNumberInputMin(item){
        if(item.min === undefined || item.verify === false) return undefined;
        let res = item.min;
        if(!item.containMin) res += 1;
        if(item.magnification !== undefined) res *= item.magnification;
        return res
      },
      /**
       * 获取数组输入框max属性值
       * @param {*} item {min:5, max:100, containMin:true,containMax:true, bigType:3, magnification:1, defaultValue:100, verify:true,},
       * */      
      getNumberInputMax(item){
        if(item.max === undefined || item.verify === false) return undefined;
        let res = item.max;
        if(!item.containMax) res -= 1;
        if(item.magnification !== undefined) res *= item.magnification;
        return res
      },
      //获取公共空校验规则
      getCommonNotNullRule(commonNotNullRuleKey){
        let commonNotNullRule = {};
        commonNotNullRuleKey.forEach((item)=>{
          commonNotNullRule[item] = [{
            required: this.formData.radio == item,
            message: this.$t('common.notNull'),
            trigger: ['change','blur']
          }]
        });

        return commonNotNullRule
      },
      /**
       * 根据key参数，返回不为空的规则列表
       * @param {String} key 验证关键key
       * @param {Boolean} noVerify 是否不验证，如有值且为true，则不验证
       * */ 
      getNotNullRuleBykey(key,noVerify){
        return [{
          required: noVerify ? false : (this.formData.radio == key),
          message: this.$t('common.notNull'),
          trigger: ['change','blur']
        }]
      },
      // 根据list和key获取对应item
      getItemByListAndKey(list, key){        
        let a = list.filter((item)=>{
          if(key == item.value) return item;
        });
        if(a.length){
          return a[0]
        } else{
          return null
        }
        
      },
      // 根据寄存器关键key，返回是否渲染组件
      isRenderByKey(list,key){
        if(typeof key != 'string'){
          return window.prettyLog.error('传参类型错误，请检查函数参数')
        }
        let res = this.getItemByListAndKey(list,key);
        return (res && !res.hide)
      },
      // 根据寄存器关键keyList，返回是否渲染组件,至少渲染一个寄存器都会返回true
      isRenderByKeyList(list,keyList){
        if(typeof keyList != 'object'){
          return window.prettyLog.error('传参类型错误，请检查函数参数')
        }
        let result = false;
        for (let index = 0; index < keyList.length; index++) {
          const key = keyList[index];
          let res = this.getItemByListAndKey(list,key);
          if(res && !res.hide){
            result = true;
            break;
          }          
        }
        return result;
      },
      /**
       * 获取输入范围提示内容字符串
       * @param {Object} item 包含 containMin， containMax ,min, max ,magnification等字段
       * @param {Boolean} isComputedMagnification 是否加入倍率计算
       * 
      */
      getInputRangerText(item,isComputedMagnification){
        if(item.min === undefined || item.verify === false || item.max === undefined) return '';
        let m = item.magnification || 1;
        let sign_1 = item.containMin ? '[' : '(';
        let sign_2 = item.containMax ? ']' : ')';
        return sign_1 + (isComputedMagnification ? item.min * m : item.min) + ',' + (isComputedMagnification ? item.max * m : item.max) + sign_2;
      },
      // 根据key list，获取最后一个 ！hide 的key
      getNoHideKey(list,keyList){
        let resKey = '';
        for (let index = 0; index < keyList.length; index++) {
          const key = keyList[index];
          let res = this.getItemByListAndKey(list,key);
          if(res && !res.hide) resKey = res.formField
        }
        return resKey;
      },
      //动态修改data某个map变量值
      resetMapData(mapName,mapData){
        this[mapName] = mapData;
      },
      //热更新引入对应协议模块
      updateModule(n){
        let DeviceUtilsAndLibFn = new DeviceUtilsAndLib()
        let f = DeviceUtilsAndLibFn.getFileName();
        let dtc = DeviceUtilsAndLibFn.getItemDtcByParam();
          window.prettyLog.success('通用/高级设置：dtc',dtc);
          window.prettyLog.success('通用/高级设置：fileName',f);
          const {
          normalSettingMixins2, advancedSettingMixins2,
        } = require(`@/views/plantManagement/deviceSet/form/mixinModule/dtcProtocol/${f}.js`).default;
        if(n == 1){
          this.normalOptions = getRes(normalSettingMixins2.normalOptions);
          this.normalRadioOptions = getRes(normalSettingMixins2.normalRadioOptions);
        }else if(n == 8){
          this.advancedOptions = getRes(advancedSettingMixins2.advancedOptions) ;
          this.advancedRadioOptions = getRes(advancedSettingMixins2.advancedRadioOptions) ;
        }
        
      },
      formDataMerge(formData){
        this.formData = {...this.formData,...formData};
      },
      //根据配置magnification 动态获取精度
      getPrecisionByConfig(registerConfigItem){
        if(registerConfigItem.precision){
          return registerConfigItem.precision;
        }
        else if(registerConfigItem.magnification){
          let lib = [
            {precision:0, magnification:1},//取整数
            {precision:1, magnification:0.1},//保留一位
            {precision:2, magnification:0.01},//保留2位
            {precision:3, magnification:0.001},//保留3位
          ];
          let list = lib.filter((item)=>{
            return item.magnification == registerConfigItem.magnification;
          });
          if(list[0]) return list[0].precision;
        }
        
      },
      //清除当前模块设置项，某寄存器（或者寄存器群组）下所有的值
      clearFormData(item){
        // console.info(item,"当前组件模块")
        let list = this.componentsTypeListConfig.filter((c)=>{
          return c.refName == item.refName;
        });

        let xxxRadioOptions = list[0].fieldVar.radioVar;//表单主要配置变量字段 this[xxxRadioOptions]

        let radio = this.formData.radio;
        if(radio !== undefined){
          if(this.formData[radio] !== undefined){//单个寄存器
            this.$set(this.formData, radio, undefined);
          }
          // 寄存器组
          this[xxxRadioOptions].forEach((child)=>{
            if(child.formField == radio && child.children){
              child.children.forEach((o)=>{
                this.$set(this.formData, o.internalFormField, undefined);                  
              });
            }
          });

           //复合寄存器带表格群组
          if(radio == 'battery_priority'){//电池优先
            this.$set(this.formData, "chargePower", undefined);  
            this.$set(this.formData, "chargeStopSoc", undefined); 
            this.$set(this.formData, "acChargeEnable", undefined); 
            this.formData.battery_priority_set_timeList.forEach((child)=>{
              child.startTime = '';
              child.endTime = '';
            })
          }
          else if(radio == 'grid_priority'){//电网优先
            this.$set(this.formData, "dischargePower", undefined);  
            this.$set(this.formData, "dischargeStopSoc", undefined); 
            this.formData.grid_priority_set_timeList.forEach((child)=>{
              child.startTime = '';
              child.endTime = '';
            })
          }
          else if(radio == 'priority_timing'){//能量管理
            this.formData.priority_timing_set_timeList.forEach((child)=>{
              child.startTime = '';
              child.endTime = '';
            })
          }         
          else if(radio == 'set_mult_reg'){//高级设置
            this.$set(this.formData, "advanced_setting_start_address", undefined);  
            this.$set(this.formData, "advanced_setting_end_address", undefined); 
            this.$set(this.formData, "advanced_setting_read_value", undefined); 
          }  
          else if(radio == 'custom_pf_line'){//自定义pf曲线设置
            this.formData.custom_pf_line_list.forEach((child)=>{
              child.percentage = undefined;
              child.powerFactor = undefined;
            })
          }         
        }
        
      },
      
    },
    destroyed(){
     
    },
    beforeRouteLeave(to, from, next){
      next();
     
    },
}