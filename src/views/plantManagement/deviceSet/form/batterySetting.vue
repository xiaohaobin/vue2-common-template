<template>
  <div>
    <div class="mg-10" >
              <el-form ref="elForm" :model="formData" :rules="rules" size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form">                
               
                <template v-for="(item,index) in radioOptions">
                  <div class="radio-item flex-wrap w-100" v-if="index < 4" :key="index">
                    <el-row class="w-100">
                        <el-col :span="radioLabelColSpan">
                          <el-form-item class="radio-form-item" label="">
                            <el-radio v-model="formData.radio" :label="item.value">{{ item.label }}</el-radio>
                          </el-form-item>
                        </el-col>

                        <el-col :span="formItemColSpan" class="text-r">
                          <el-form-item :prop="item.formField" label="">
                            <el-input-number v-model="formData[item.formField]" :placeholder="$t('input_hint')"  
                              :min="getNumberInputMin(item)" 
                              :max="getNumberInputMax(item)" 
                              :controls="false" 
                              :precision="1" 
                              :id="getMD5Id(item.formField)"
                              :name="getMD5Id(item.formField)"
                              style="width:100%"
                              :disabled="formData.radio != item.value  ">                           
                            </el-input-number>
                            <span class="time-form-label-unit">{{ item.unit }}</span>
                          </el-form-item>                        
                        </el-col>
                        <!-- <el-col :span="formItemUnitColSpan" >
                          <span class="time-form-label">{{ item.unit }}</span>
                        </el-col> -->
                        <el-col :span="formItemRangeColSpan" v-if="item.verify">
                          <span class="time-form-label">{{ $baseUnit.getInputRangerText( item, true ) }}</span>
                        </el-col>

                    </el-row>
                  </div>                  
                </template>

                <div class="radio-item flex-wrap w-100" >
                    <el-row class="w-100">
                        <el-col :span="radioLabelColSpan">
                          <el-form-item class="radio-form-item" label="">
                            <el-radio v-model="formData.radio" label="number_of_lead_acid_batteries">{{ '铅酸电池节数' }}</el-radio>
                          </el-form-item>
                        </el-col>

                        <el-col :span="formItemColSpan" class="text-r">
                          <el-form-item prop="number_of_lead_acid_batteries" label="">
                            <el-select v-model="formData.number_of_lead_acid_batteries" :placeholder="$t('select_hint')" 
                              style="width:93%"
                              :id="getMD5Id('number_of_lead_acid_batteries')"
                              :disabled="formData.radio != radioOptions[4].value" >
                              <el-option v-for="(item, index) in battery_number_options" :key="index" :label="item.label" :value="item.value"
                                :disabled="item.disabled"></el-option>
                            </el-select>
                          </el-form-item>                        
                        </el-col>
                        <el-col :span="1" >
                          <span class="time-form-label">{{ radioOptions[4].unit }}</span>
                        </el-col>

                    </el-row>
                  </div>
                
              </el-form>

            </div>
  </div>
</template>

<script>
  import { mixins  } from './form-mixins'
  import DeviceDtcLib from "@/utils/deviceDtcLib"
  let DeviceDtcLibFn;

  export default {
    // name:"",
    mixins:[mixins],
    data(){
      return{
        // 设备信息，关键判断条件
        deviceInfo:{sn:'123456',dtc:3725},
        formData:{
          radio: undefined,
          off_grid_discharge_soc:undefined,
          cc_current:undefined,
          lv_voltage:undefined,
          cv_voltage:undefined,
          number_of_lead_acid_batteries:undefined,
        },
        battery_number_options:[
          {label: 0 ,value: 0},
          {label: 12 ,value: 12},
          {label: 18 ,value: 18},
          {label: 24 ,value: 24},
          {label: 36 ,value: 36},
        ],
        radioOptions:[
          {
            "label": "离网放电SOC",
            "value": "off_grid_discharge_soc",
            "formField":"off_grid_discharge_soc",
            "min":10,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
          },
          {
            "label": "CC电流",
            "value": "cc_current",
            "formField":"cc_current",
            "min":1,
            "max":25,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,
            "unit":"A",
          },
          {
            "label": "LV电压",
            "value": "lv_voltage",
            "formField":"lv_voltage",
            "min":100,
            "max":120,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,
            "unit":"V",
          },
          {
            "label": "CV电压",
            "value": "cv_voltage",
            "formField":"cv_voltage",
            "min":120,
            "max":150,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,
            "unit":"V",
          },
          {
            "label": "铅酸电池节数",
            "value": "number_of_lead_acid_batteries",
            "formField":"number_of_lead_acid_batteries",
            "verify":false,//是否要验证
            "unit":"节",
          },
        ],
        // 业务需求定义输入范围，结合deviceInfo字段获取当当前设备设置的限制输入范围item  最终根据bigType  deviceModelType字段判断
        inputRangeMap:{        
          cc_current:[
            {min:100, max:12500, containMin:true,containMax:true, bigType:1, deviceModel:'SPH 3-6K TL-HU', deviceModelType:5, magnification:0.1, defaultValue:6000, verify:true,},
            {min:100, max:8300, containMin:true,containMax:true, bigType:1, deviceModel:'SPH3~6K TL BL-UP', deviceModelType:3, magnification:0.1, defaultValue:6000, verify:true,},
            {min:1, max:25, containMin:true,containMax:true, bigType:3, magnification:1, defaultValue:25, verify:true,}
          ],
          lv_voltage:[
            {min:4400, max:5000, containMin:true,containMax:true, bigType:1, magnification:0.01, defaultValue:4800, verify:true,},
            {min:100, max:120, containMin:true,containMax:true, bigType:3, magnification:0.1, defaultValue:115, verify:true,},
          ],
          cv_voltage:[
            {min:5500, max:5920, containMin:true,containMax:true, bigType:1, magnification:0.1, defaultValue:5800, verify:true,},
            {min:120, max:150, containMin:true,containMax:true, bigType:3, magnification:0.1, defaultValue:145, verify:true,},
          ]
        },
        
      }
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    computed:{      
      rules(){
        return {
          off_grid_discharge_soc: [{
            required: this.formData.radio == this.radioOptions[0].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
          cc_current:[{
            required: this.formData.radio == this.radioOptions[1].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
          lv_voltage:[{
            required: this.formData.radio == this.radioOptions[2].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
          cv_voltage:[{
            required: this.formData.radio == this.radioOptions[3].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
        }
      },
      // // 配置传递到服务器的id和对应项字段
      // radioOptions(){         
       
      //   //重新设置表单规则器具        
      //   return this.resetRadioOptions()
      // },
    },   
    watch:{},
    created(){
      DeviceDtcLibFn = new DeviceDtcLib(this.deviceInfo);
      let deviceInfoHasBigType = DeviceDtcLibFn.getDeviceInfoByDtc();
      this.deviceInfo = {...deviceInfoHasBigType, ...this.deviceInfo};//有了bigType和 deviceModelType字段

         //重新设置表单规则器具        
      this.resetRadioOptions();

      //根据当前是否单相三相，设置部分字段默认值 
      this.setDefaultValueForSomeFiled()
      
    },
    mounted(){},
    methods:{
      //重新设置表单规则器具
      resetRadioOptions(){          
        
          //根据设备信息，精准获取寄存器输入规则
          let inputRangeMap = this.getInputRangeMapByDeviceInfo();
          this.radioOptions.forEach((item)=>{
            let key = item.formField;
            if(inputRangeMap[key]){
              let {min, max, containMax, containMin, verify, magnification, defaultValue} = inputRangeMap[key];
              item.min = min;
              item.max = max;
              item.containMax = containMax;
              item.containMin = containMin;
              item.magnification = magnification;
              item.defaultValue = defaultValue;
              item.verify = verify;
              //设定默认值
              this.formData[key] = defaultValue * magnification;
            }
                
          });
          
          return this.radioOptions;
      },
      //根据当前是否单相三相，设置部分字段默认值 
      setDefaultValueForSomeFiled(){
        let isOneAndTree = [1,3].includes(this.deviceInfo.bigType);
        if(this.deviceInfo.bigType === 1){
          this.formData.off_grid_discharge_soc = 10;
          this.formData.number_of_lead_acid_batteries = 0;
          this.battery_number_options[0].disabled = false;//
        }else if(this.deviceInfo.bigType === 3){
          this.formData.off_grid_discharge_soc = 20;
          this.formData.number_of_lead_acid_batteries = 12;
          this.battery_number_options[0].disabled = true;//三相机器禁止选择第一项
        }
      },
      //根据设备信息，精准获取寄存器输入规则
      getInputRangeMapByDeviceInfo(){
          let inputRangeMap = {};//最终输出各个属性值为null的不需要验证
          for(let key in this.inputRangeMap){
            if(!this.deviceInfo.bigType){
              inputRangeMap[key] = null;
            }else{
              let list = this.inputRangeMap[key].filter((item)=>{
                if(!item.deviceModelType){//不确定机型的判断大类即可
                  if(item.bigType === this.deviceInfo.bigType) return item;
                }else{
                  if(item.bigType === this.deviceInfo.bigType && item.deviceModelType === this.deviceInfo.deviceModelType) return item;
                }
                
              });
              if(list.length === 0){
                inputRangeMap[key] = null;
              }else {
                inputRangeMap[key] = list[0];
              }

            }            
          }
          return inputRangeMap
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
      //向父组件发送设置参数
      setDeviceParam(){
        this.$emit('setDeviceParam', this.getSubmitData())
      },
      //回写表单
      blackWriteForm(data){
        this.formData[this.formData.radio] = data;
      },
      getSubmitData(){   
        let res = {};     
        let list = this.radioOptions.filter((item)=>{
          return this.formData.radio == item.value;
        });
        let field = list[0].formField;
        let radio = this.formData.radio;  
        res.type = radio;
        res.value= this.formData[field];
        return res
      },
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
@import './style.scss';
</style>