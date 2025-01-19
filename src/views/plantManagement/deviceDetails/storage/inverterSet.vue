<template>
  <div>
      <el-row :gutter="20" class="base-box-style-box">
          <el-col :span="7" class="base-box-style-box-item">
              <common-base></common-base>
          </el-col>

          <el-col :span="17" class="pd-20 base-box-style-box-item has-left-border">
            <!-- <div class="flex-space-between">
              <div class="fs-16 ml-10 mr-10">{{ $t('amVeHfvu_llVlidlv_ithio') }}</div>              
            </div> -->

            <div class=" ml-10 mr-10" >
              <el-form ref="elForm" :model="formData"  size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form" :rules="rules">
                <!-- 开关机设置sss -->
                <div class="fs-16 mb-15">开关机设置</div>
                <div class="radio-item">
                  <el-row >
                    <el-col :span="4">
                        <el-form-item class="radio-form-item" label="">
                          <el-radio v-model="formData.radio" label="tlx_on_off">{{ '开关机' }}</el-radio>
                        </el-form-item>
                      </el-col>

                      <el-col :span="7">
                        <el-form-item prop="tlx_on_off" label="">
                          <el-select v-model="formData.tlx_on_off" :placeholder="$t('select_hint')" clearable :disabled="formData.radio != 'tlx_on_off'" >
                              <el-option v-for="(item, index) in powerOnList" :key="index" :label="item.label" :value="item.value"
                                :disabled="item.disabled"></el-option>
                            </el-select>
                        </el-form-item>
                      </el-col>
                  </el-row>
                </div>
                <!-- 开关机设置eee -->
                
                <!-- 时间设置sss -->
                <div class="fs-16 mb-15">时间段设置</div>
                <div class="radio-item time-radio-item" v-for="(item,index) in timeRadioOptions" :key="index">
                  <el-row >
                      <el-col :span="4">
                        <el-form-item class="radio-form-item" label="">
                          <el-radio v-model="formData.radio" :label="item.value">{{ item.label }}</el-radio>
                        </el-form-item>                        
                      </el-col>

                      <el-col :span="7">
                        <el-form-item :prop="'enabled_' + index" label="">
                          <el-select v-model="formData.timeList[index].enabled" :placeholder="$t('select_hint')" clearable :disabled="formData.radio != item.value" @change="enabledChange(index)">
                              <el-option v-for="(v, key) in enabledList" :key="key" :label="v.label" :value="v.value"
                                :disabled="v.disabled"></el-option>
                            </el-select>
                        </el-form-item>
                      </el-col>

                      <el-col :span="4"><span class="time-form-label">模式</span></el-col>
                      <el-col :span="7">
                        <el-form-item label="" :prop="'mode_' + index">
                          <el-select v-model="formData.timeList[index].mode" :placeholder="$t('select_hint')" :disabled="formData.radio != item.value" >
                              <el-option v-for="(v, i) in modeList" :key="i" :label="v.label" :value="v.value"
                                :disabled="v.disabled"></el-option>
                            </el-select>
                        </el-form-item>
                      </el-col>
                  </el-row>

                  <el-row >
                    <el-col :span="4" class="pl-25"><span class="time-form-label">开始时间</span></el-col>  
                    <el-col :span="7">
                      <el-form-item label="" class="time-el-form-item" :prop="'startTime_' + index" >
                        <el-time-select
                          style="width:100%"
                          placeholder="开始时间"
                          :disabled="formData.radio != item.value"
                          v-model="formData.timeList[index].startTime"
                          :picker-options="{
                            start: '00:00',
                            step: '00:01',
                            end: '23:59',
                            maxTime: formData.timeList[index].endTime
                          }">
                        </el-time-select>
                      </el-form-item>
                    </el-col>                    

                    <el-col :span="4"><span class="time-form-label">结束时间</span></el-col>
                    <el-col :span="7">
                      <el-form-item label="" class="time-el-form-item" :prop="'endTime_' + index">
                        <el-time-select
                          placeholder="结束时间"
                          style="width:100%"
                          :disabled="formData.radio != item.value"
                          v-model="formData.timeList[index].endTime"
                          :picker-options="{
                            start: '00:00',
                            step: '00:01',
                            end: '23:59',
                            minTime: formData.timeList[index].startTime
                          }">
                        </el-time-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
               
                </div>
                <!-- 时间设置eee -->

                <!-- 储能参数设置sss -->
                <div class="fs-16 mb-15">储能参数设置</div>
                <div class="radio-item flex-wrap w-100">
                  <template v-for="(item,index) in radioOptions" >
                    <el-row class="w-50" v-if="item.title == 'storage' " :key="index">
                      <el-col :span="12">
                        <el-form-item class="radio-form-item" label="">
                          <el-radio v-model="formData.radio" :label="item.value">{{ item.label }}</el-radio>
                        </el-form-item>
                      </el-col>

                      <el-col :span="7">
                        <el-form-item :prop="item.formField" label="">
                          <!-- <el-input v-model="formData[item.formField]" :placeholder="$t('input_hint')"></el-input> -->
                          <el-input-number v-model="formData[item.formField]" :placeholder="$t('input_hint')"  :min="item.min" :max="item.max" :controls="false" 
                          style="width:100%"
                          :disabled="formData.radio != item.formField"></el-input-number>
                        </el-form-item>
                      </el-col>
                      <el-col :span="3" >
                        <span class="time-form-label">{{ getInputRangerText(item) }}</span>
                      </el-col>
                    </el-row>
                  </template>                  
                </div>
                <!-- 储能参数设置eee -->

                <!-- 单机防逆流设置sss -->
                <div class="fs-16 mb-15">单机防逆流</div>
                <div class="radio-item flex-wrap w-100">
                  <el-row class="w-100">
                      <el-col :span="10">
                        <el-form-item class="radio-form-item" label="">
                          <el-radio v-model="formData.radio" label="backflow_setting">{{ '防逆流使能' }}</el-radio>
                        </el-form-item>
                      </el-col>

                      <el-col :span="8">
                        <el-form-item prop="backflow_setting" label="">
                          <el-select v-model="formData.backflow_setting" :placeholder="$t('select_hint')" clearable :disabled="formData.radio != 'backflow_setting'" style="width:100%">
                              <el-option v-for="(item, index) in enabledList" :key="index" :label="item.label" :value="item.value"
                                :disabled="item.disabled"></el-option>
                            </el-select>
                        </el-form-item>
                      </el-col>
                  </el-row>

                  <el-row class="w-100">
                    <el-col :span="10" class="pl-25"><span class="time-form-label">防逆流功率百分比</span></el-col>  
                    <el-col :span="8">
                      <el-form-item prop="antiBackflowPowerPercentage" label="">
                        <el-input-number v-model="formData.antiBackflowPowerPercentage" :placeholder="$t('input_hint')"  :min=" -100 " :max=" 100 " :controls="false" 
                        :precision="1" style="width:100%"
                        :disabled="formData.radio != 'backflow_setting' || formData.backflow_setting !== 1 "></el-input-number>
                      </el-form-item>
                    </el-col>
                      <el-col :span="3" >
                      <span class="time-form-label">{{ getInputRangerText( getAntiBackflowPowerPercentageItem() ) }}</span>
                    </el-col>
                  </el-row>

                  <template v-for="(item,index) in radioOptions" >
                    <el-row :class=" 'w-100' " v-if="item.title == 'antiBackflow' " :key="index">
                      <el-col :span="10">
                        <el-form-item class="radio-form-item" label="">
                          <el-radio v-model="formData.radio" :label="item.value">{{ item.label }}</el-radio>
                        </el-form-item>
                      </el-col>

                      <el-col :span="8">
                        <el-form-item :prop="item.formField" label="">
                          <el-input-number v-model="formData[item.formField]" :placeholder="$t('input_hint')"  :min="item.min*1" :max="item.max*1" :controls="false" 
                          :precision="item.precision" style="width:100%"
                          :disabled="formData.radio != item.formField"></el-input-number>
                        </el-form-item>
                      </el-col>
                      <el-col :span="3" >
                        <span class="time-form-label">{{ getInputRangerText(item) }}</span>
                      </el-col>
                    </el-row>
                  </template>                  
                </div>
                <!-- 单机防逆流设置eee -->
                
              </el-form>

            </div>

          </el-col>

          <common-config-submit :comWidth="comWidth" @onSubmit="onSubmitFn" ref="commonConfigSubmitDOM" @onRead="onRead"></common-config-submit>
      </el-row>
  </div>
</template>

<script>
import Cookies from 'js-cookie'
  import commonBase from './common'
  import commonConfigSubmit from '@/views/plantManagement/components/commonConfigSubmit'
  import { setDeviceParam ,readTLXParam , readINVParam, readMAXParam} from '@/api/deviceSet'
  import { MD5 } from '@/utils/MD5'

  export default {
    // name:"",
    data(){      
      return{
        formData: {
          radio: undefined,
          tlx_on_off:undefined,
          timeList:[
            {'enabled':undefined, 'mode':0, 'startTime':'' ,'endTime':''},//时间段1数据
            {'enabled':undefined, 'mode':0, 'startTime':'' ,'endTime':''},//时间段2数据
            {'enabled':undefined, 'mode':0, 'startTime':'' ,'endTime':''},//时间段3数据
            {'enabled':undefined, 'mode':0, 'startTime':'' ,'endTime':''},//时间段4数据
            {'enabled':undefined, 'mode':0, 'startTime':'' ,'endTime':''},//时间段5数据
            {'enabled':undefined, 'mode':0, 'startTime':'' ,'endTime':''},//时间段6数据
          ],
          charge_power:undefined,//充电功率
          discharge_power: undefined,//放电功率
          charge_stop_soc: undefined,//充电停止SOC
          discharge_stop_soc: undefined,//离网放电停止SOC
          on_grid_discharge_stop_soc: undefined,//并网放电停止SOC
          backflow_setting:undefined,//防逆流使能
          antiBackflowPowerPercentage:undefined,//防逆流功率百分比
          tlx_backflow_default_power:undefined,//防逆流失效后的默认功率
        },        
        //配置传递到服务器的id和对应项字段
        radioOptions: [
          {
            "label": "开关机",
            "value": "tlx_on_off",
            "formField":"tlx_on_off",
          }, 
          {
            "label": this.$t('charge_power_rate_n_ser'),//"充电功率",
            "value": "charge_power",
            "formField":"charge_power",            
            "title": "storage",//储能机设置的标识
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          }, 
          {
           "label": this.$t('discharge_power_rate_n_ser'), // "放电功率"
            "value": "discharge_power",
            "formField":"discharge_power",
            "title": "storage",//储能机设置的标识
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          }, 
          {
           label:'充电停止SOC', labelLangKey: 'LTYqPEfl_TxapeFSN_liRKF',
            "value": "charge_stop_soc",
            "formField":"charge_stop_soc",
            "title": "storage",//储能机设置的标识
            "min":11,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          }, 
          {
            label:'离网放电停止SOC', labelLangKey: 'yorRtqvu_keqGiHbm_boebJ',
            "value": "discharge_stop_soc",
            "formField":"discharge_stop_soc",
            "title": "storage",//储能机设置的标识
            "min":10,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          }, 
          {
            label:'并网放电停止SOC', radioSpan: ['cn','hk'].includes( Cookies.get('language') ) ? undefined : 11, "span":11, labelLangKey: 'dSaWZgza_zviCHmjJ_gjxFD',
            "value": "on_grid_discharge_stop_soc",
            "formField":"on_grid_discharge_stop_soc",
            "title": "storage",//储能机设置的标识
            "min":10,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          }, 
          {
            label:'防逆流使能', labelLangKey: 'gSCJsvEq_sRDCEqlb_uxdAc',
            "value": "backflow_setting",
            "formField":"backflow_setting"
          }, 
          {
            "label": "防逆流功率百分比",
            "value": "antiBackflowPowerPercentage",
            "formField":"antiBackflowPowerPercentage",
            "title": "antiBackflowPowerPercentage",//防逆流设置的标识
            "min":'-100.0',
            "max":'100.0',
            precision:1,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          }, 
          {
            "label": "防逆流失效后的默认功率",
            "value": "tlx_backflow_default_power",
            "formField":"tlx_backflow_default_power",
            "title": "antiBackflow",//防逆流设置的标识
            "min":'0.0',
            "max":'100.0',
            precision:1,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          }, 
        ],  
        timeRadioOptions:[
          {
            "label": "时间段1",
            "value": "time_1",
            "formField":['enabled', 'mode', 'startTime','endTime']
          },
          {
            "label": "时间段2",
            "value": "time_2",
            "formField":['enabled', 'mode', 'startTime','endTime']
          },
          {
            "label": "时间段3",
            "value": "time_3",
            "formField":['enabled', 'mode', 'startTime','endTime']
          },
          {
            "label": "时间段4",
            "value": "time_4",
            "formField":['enabled', 'mode', 'startTime','endTime']
          },
          {
            "label": "时间段5",
            "value": "time_5",
            "formField":['enabled', 'mode', 'startTime','endTime']
          },
          {
            "label": "时间段6",
            "value": "time_6",
            "formField":['enabled', 'mode', 'startTime','endTime']
          },
        ] ,
        comWidth:'calc('+ (17/24*100) +'% - 1px)'
      }
    },
    components:{
      commonBase,
      commonConfigSubmit
    },
    provide(){//提供给子组件的参数
        return {
            superParams:this
        }
    },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    computed:{
      powerOnList(){
        return [
          {label:'开机', value:1},
          {label:'关机', value:0},
        ]
      },       
      enabledList(){
        return [
          {label:this.$t('bwWZeLSf_PNWuzKWj_xrEAq'), value:1},
          {label:'非使能', value:0},
        ]
      },
      modeList(){
        return [          
          {label:'负载优先', labelLangKey: 'load_first_n_ser', value:0},
          {label:'电池优先', labelLangKey: 'bat_first_n_ser', value:1},
          {label:'电网优先', labelLangKey: 'grid_first_n_ser', value:2},
        ]
      },
      rules(){
        const _this = this;
        //公共时间设置--使能--的验证方法
        const enabledValidFn = function(rule, value, callback){
          let f = rule.field;
          let sort = f.replace('enabled_','') * 1 ;
          let radioVal = _this.timeRadioOptions[sort].value;
          if(_this.formData.radio !== radioVal) return callback();//无需验证

          if(_this.formData.timeList[sort].enabled !== undefined && _this.formData.timeList[sort].enabled !== '') return callback();
          return callback( new Error( _this.$t('common.notNull')) );          
        };

        const EnabledRule = [
            {
              required: true,
              validator:enabledValidFn,
              trigger: 'change'
            }
        ];

        //公共时间设置--模式--的验证方法
        const modeValidFn = function(rule, value, callback){
          let f = rule.field;
          let sort = f.replace('mode_','') * 1 ;
          let radioVal = _this.timeRadioOptions[sort].value;

          if(_this.formData.radio !== radioVal) return callback();//无需验证
          if(_this.formData.timeList[sort].enabled == 1){//使能，需要验证
            if(_this.formData.timeList[sort].mode !== undefined && _this.formData.timeList[sort].mode !== '') return callback();
            return callback( new Error( _this.$t('common.notNull')) );          
          }else{
            return callback();//未选中使能，无需验证
          } 
          
        };

        const modeRule = [
            {
              required: true,
              validator:modeValidFn,
              trigger: 'change'
            }
        ];

        //公共时间设置--开始时间--的验证方法
        const startTimeValidFn = function(rule, value, callback){
          let f = rule.field;
          let sort = f.replace('startTime_','') * 1 ;
          let radioVal = _this.timeRadioOptions[sort].value;

          if(_this.formData.radio !== radioVal) return callback();//无需验证

          if(_this.formData.timeList[sort].startTime !== undefined && _this.formData.timeList[sort].startTime !== '') return callback();
            return callback( new Error( _this.$t('common.notNull')) );     

          // if(_this.formData.timeList[sort].enabled == 1){//使能，需要验证
          //   if(_this.formData.timeList[sort].startTime !== undefined && _this.formData.timeList[sort].startTime !== '') return callback();
          //   return callback( new Error( _this.$t('common.notNull')) );          
          // }else{
          //   return callback();//未选中使能，无需验证
          // } 
          
        };

        const startTimeRule = [
            {
              required: true,
              validator:startTimeValidFn,
              trigger: 'change'
            }
        ];

        //公共时间设置--结束时间--的验证方法
        const endTimeValidFn = function(rule, value, callback){
          let f = rule.field;
          let sort = f.replace('endTime_','') * 1 ;
          let radioVal = _this.timeRadioOptions[sort].value;

          if(_this.formData.radio !== radioVal) return callback();//无需验证
          if(_this.formData.timeList[sort].endTime !== undefined && _this.formData.timeList[sort].endTime !== '') return callback();
            return callback( new Error( _this.$t('common.notNull')) );        
          // if(_this.formData.timeList[sort].enabled == 1){//使能，需要验证
          //   if(_this.formData.timeList[sort].endTime !== undefined && _this.formData.timeList[sort].endTime !== '') return callback();
          //   return callback( new Error( _this.$t('common.notNull')) );         
          // }else{
          //   return callback();//未选中使能，无需验证
          // } 
           
        };

        const endTimeRule = [
            {
              required: true,
              validator:endTimeValidFn,
              trigger: 'change'
            }
        ];
         
        //非空验证
        const notNullValidFn = function(rule, value, callback){
          let f = rule.field;          
          if(f == _this.formData.radio){
            if(value !== undefined && value !== '') return callback();
            return callback( new Error( _this.$t('common.notNull')) );         
          }else{
            return callback();
          }
          
        }

        //防逆流百分比验证
        const antiBackflowPowerPercentageValidFn = function(rule, value, callback){
          console.log(_this.formData.radio,_this.formData.backflow_setting,"防逆流百分比验证")
          if(_this.formData.radio == 'backflow_setting' && _this.formData.backflow_setting == 1){//防逆流使能开启
            if(value !== undefined && value !== '') return callback();
            return callback( new Error( _this.$t('common.notNull')) );         
          }else{
            return callback();
          }          
        }
        

        const notNullValidRule = [
            {
              required: true,
              validator:notNullValidFn,
              trigger: 'blur'
            }
        ];

        return {
          tlx_on_off:notNullValidRule,          
          enabled_0: EnabledRule,
          enabled_1: EnabledRule,
          enabled_2: EnabledRule,
          enabled_3: EnabledRule,
          enabled_4: EnabledRule,
          enabled_5: EnabledRule,
          mode_0: modeRule,
          mode_1: modeRule,
          mode_2: modeRule,
          mode_3: modeRule,
          mode_4: modeRule,
          mode_5: modeRule,
          startTime_0: startTimeRule,
          startTime_1: startTimeRule,
          startTime_2: startTimeRule,
          startTime_3: startTimeRule,
          startTime_4: startTimeRule,
          startTime_5: startTimeRule,
          endTime_0: endTimeRule,
          endTime_1: endTimeRule,
          endTime_2: endTimeRule,
          endTime_3: endTimeRule,
          endTime_4: endTimeRule,
          endTime_5: endTimeRule,
          charge_power: notNullValidRule,
          discharge_power:notNullValidRule,
          charge_stop_soc: notNullValidRule,
          discharge_stop_soc:notNullValidRule,
          on_grid_discharge_stop_soc: notNullValidRule,
          backflow_setting: notNullValidRule,//防逆流使能
          antiBackflowPowerPercentage:[
              {
                required: true,
                validator:antiBackflowPowerPercentageValidFn,
                trigger: 'change'
              }
          ],
          tlx_backflow_default_power:notNullValidRule,//防逆流失效后的默认功率
          
        }
      },
    },
    created(){},
    mounted(){},
    methods:{
      getAntiBackflowPowerPercentageItem(){
        let list = this.radioOptions.filter((item)=>{
          return item.title == 'antiBackflowPowerPercentage'
        });
        return list[0]
      },
      enabledRule(item){
        return [{
                required: this.formData.radio == item.value, message: this.$t('common.notNull'),trigger: 'change'
              }]
      },
      submitForm() {
        this.$refs['elForm'].validate(valid => {         
          if (!valid) return;
          this.setDeviceParam()
          // TODO 提交表单
        })
      },
      resetForm() {
        this.$refs['elForm'].resetFields()
      },
      onSubmitFn(){
        this.submitForm()
      },
      //设置设备参数
      async setDeviceParam(){
        let params = this.getSubmitData();
        if(params.type == "backflow_setting" && params.params == 1){//防逆流使能的时候，添加百分比功率
          params.params += (',' + this.formData.antiBackflowPowerPercentage);
        }
        
        await setDeviceParam(params, params.deviceType == 'tlx' ? 'setTlxDeviceParam' : undefined)
      },
      enabledChange(index){
        console.log('改变索引',index)
        if(this.formData.timeList[index].enabled !== undefined){
          this.$refs['elForm'].clearValidate('enabled_' + index)
        }
        // this.$set(this.formData.timeList[index], 'enabled', this.formData.timeList[index].enabled)
      },
      //获取输入范围提示内容字符串
      getInputRangerText(item){
        let sign_1 = item.containMin ? '[' : '(';
        let sign_2 = item.containMax ? ']' : ')';
        return sign_1 + item.min + ',' + item.max + sign_2;
      },
      // 获取设置的数据
      getSubmitData(noRadio){
        let deviceInfo = this.$store.getters['deviceDetails/getDeviceInfo'];
        let res = {
          serialNum: deviceInfo.mainId,
          password:MD5( this.$refs.commonConfigSubmitDOM.form.password ),
          action:this.getActionByDeviceTypeName(deviceInfo.deviceTypeName),
          deviceType:deviceInfo.deviceTypeName
        };
        if(noRadio) return res;
        let radio = this.formData.radio;  
        let ss = 'time_'; 
        if(radio.indexOf('time_') === 0){//时间设置
          let sort = radio.slice(ss.length);
          res.type = 'time_segment' + sort;
         
          let params = Object.values(this.formData.timeList[sort-1]);
          console.log(params,"提交的参数")
          res.params = params.join();
        }else{//其他 设置
          res.type = radio;
          res.params = this.formData[radio]
        }        
        return res
      },
      getActionByDeviceTypeName(deviceTypeName){
        let action = 'tlxSet';
        if(deviceTypeName == 'tlx'){
          action = 'tlxSet'
        }else if(deviceTypeName == 'inv'){
          action = 'invSet'
        }if(deviceTypeName == 'max'){
          action = 'maxSet'
        }
        return action
      },
      async onRead(){
        let res;
        let params = this.getSubmitData(true);
        let {serialNum, password} = params;
        // serialNum = 'ZNL8E2P02B'
        if(params.action == 'tlxSet'){
          res = await readTLXParam({serialNum, password});
        }
        else if(params.action == 'invSet'){
          res = await readINVParam({serialNum, password});
        }
        else if(params.action == 'maxSet'){
          res = await readMAXParam({serialNum, password});
        }
        if(res.code === 200) this.blackWriteOnRead(res.data)
      },
      //处理读取寄存器数据回写
      blackWriteOnRead(data){
        if(!data) return;
        for(let key in data){
          if(key == 'backflow_setting'){//处理防逆流使能和防逆流功率百分比同一个寄存器问题
            let backflowData = data[key];
            backflowData = backflowData.split(',').map((item)=>{return item * 1});
            this.formData['backflow_setting'] = backflowData[0];
            if(backflowData[1] !== undefined) this.formData['antiBackflowPowerPercentage'] = backflowData[1];
          }else{
            this.formData[key] = data[key];
          }
          //处理时间设置
          if(key.indexOf('time_segment') >= 0){
            let s = 'time_segment';//time_segment
            let sort = key.slice(s.length)*1;
            // if(data[key].indexOf('0') === 0){//读取到的时间设置是非使能
            //   this.formData.timeList[sort-1]['enabled'] = 0;//
            //   this.formData.timeList[sort-1]['mode'] = undefined;//
            //   this.formData.timeList[sort-1]['startTime'] = '';//
            //   this.formData.timeList[sort-1]['endTime'] = '';//
            // }else{
            //   let timeListItemData = data[key].split(',');
            //   this.formData.timeList[sort-1]['enabled'] = timeListItemData[0] * 1;//
            //   this.formData.timeList[sort-1]['mode'] = timeListItemData[1] * 1;//
            //   this.formData.timeList[sort-1]['startTime'] = timeListItemData[2];//
            //   this.formData.timeList[sort-1]['endTime'] = timeListItemData[3];//
            // }
            let timeListItemData = data[key].split(',');
            console.log('转化后的时间数据',timeListItemData)
            this.formData.timeList[sort-1]['enabled'] = timeListItemData[0] * 1;//
            this.formData.timeList[sort-1]['mode'] = timeListItemData[1] == '' ? undefined : timeListItemData[1]*1;
            this.formData.timeList[sort-1]['startTime'] = timeListItemData[2] || '';//
            this.formData.timeList[sort-1]['endTime'] = timeListItemData[3] || '';//
          }

        }
      },
      
    },
    destroyed(){//注销监听器和图表，防止内存过意
     
    },
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>

.base-box-style-box{  
  box-sizing: border-box;
  .radio-item>div:first-child,.radio-item>.time-radio-item-p-1>div:first-child{min-width: 120px;}

  
  .radio-item{
    .el-date-editor.el-input, .el-date-editor.el-input__inner{
        width: 187px;
    }
    .time-form-label{line-height: 32px;}
  }
  .base-box-style-box-item{height: 100%;overflow: auto;}
  &>div.has-left-border{
    border-left:1px solid #ddd;
    height: 100%;
  }
}
</style>