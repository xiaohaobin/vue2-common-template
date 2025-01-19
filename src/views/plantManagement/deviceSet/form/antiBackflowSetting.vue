<template>
  <div>
    <div class="mg-10" >
              <el-form ref="elForm" :model="formData" :rules="rules" size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form">                
                
                <div class="radio-item">
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" :label="radioOptions[0].value">{{ $t('OtHBvNMI_lYlBYPve_MBPie') }}</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6" class="text-r">
                      <el-form-item prop="backflow_setting" label="">
                        <el-select v-model="formData.backflow_setting" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[0].value" 
                        :id="getMD5Id('backflow_setting')" >
                            <el-option v-for="(item, index) in commonEnableOptions" :key="index" :label="item.label" :value="item.value"
                              :disabled="item.disabled"></el-option>
                          </el-select>
                      </el-form-item>
                    </el-col>
                    <el-col :span="10">
                      <div class="w-100 flex-flex-start">
                        <el-form-item prop="backflow_setting_percent" label="">
                          <el-input-number v-model="formData.backflow_setting_percent" :placeholder="$t('input_hint')"  
                          :min="getNumberInputMin(backflow_setting_percent_rule)" 
                           :max="getNumberInputMax(backflow_setting_percent_rule)" 
                          :controls="false" 
                          :precision="1" 
                          :name="getMD5Id('backflow_setting_percent')"
                          :id="getMD5Id('backflow_setting_percent')"
                          style="width:100%"
                          :disabled="formData.radio != radioOptions[0].value "></el-input-number>
                          <span class="time-form-label-unit">{{ backflow_setting_percent_rule.unit }}</span>
                        </el-form-item>
                        <span class="time-form-label">{{ $baseUnit.getInputRangerText( backflow_setting_percent_rule ) }}</span>
                      </div>
                    </el-col>
                  </el-row>
                </div>

                <div class="radio-item">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" :label="radioOptions[1].value">单相防逆流使能</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col :span="6" class="text-r">
                      <el-form-item prop="single_export" label="">
                        <el-select v-model="formData.single_export" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[1].value" 
                    :id="getMD5Id('single_export')">
                        <el-option v-for="(item, index) in commonEnableOptions" :key="index" :label="item.label" :value="item.value"
                          :disabled="item.disabled"></el-option>
                      </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>

              </el-form>

            </div>
  </div>
</template>

<script>
  import { mixins  } from './form-mixins'
  let commonPPRule = {
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,
            "unit":"%",
          };
  export default {
    // name:"",
    mixins:[mixins],
    data(){
      return{
        formData:{
          radio: undefined,
          backflow_setting:1,//单机防逆流使能
          backflow_setting_percent:100,//单机防逆流功率-百分比
          single_export:1,//单项防逆流使能
          
        },
        // 配置传递到服务器的id和对应项字段
        radioOptions:[
          {
            "label": this.$t('OtHBvNMI_lYlBYPve_MBPie'),
            "value": "backflow_setting",
            "formField":"backflow_setting",
            labelLangKey:'OtHBvNMI_lYlBYPve_MBPie',
          },
          {
            label:'单相防逆流使能', labelLangKey: 'tilsTZWC_utuEpcQq_gqvMn',
            "value": "single_export",
            "formField":"single_export"
          },
        ],
        backflow_setting_percent_rule:{...commonPPRule},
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
      single_phase_setting_options(){
        return [
          {value:1, label:this.$t('bwWZeLSf_PNWuzKWj_xrEAq')},
          {value:0, label: '不使能', "labelLangKey": "XnrAYgwL_AcNHNTJy_ncJux",},
        ]
      },      
      rules(){
        let backflow_setting_ver = [{
            required: this.formData.radio == this.radioOptions[0].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }];
        return {
          backflow_setting: backflow_setting_ver,          
          backflow_setting_percent: backflow_setting_ver,
          single_export:[{
            required: this.formData.radio == this.radioOptions[1].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
        }
      },
    },   
    watch:{},
    created(){},
    mounted(){},
    methods:{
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
        if(this.formData.radio == 'backflow_setting'){
          this.formData.backflow_setting = data.enable*1;
          this.formData.backflow_setting_percent = data.percent;
        }else{
          this.formData[this.formData.radio] = data;
        }
       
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
        if(radio == 'backflow_setting'){
          delete res.value;
          res.jsonValue = {
            enable:this.formData.backflow_setting,
            percent:this.formData.backflow_setting_percent
          }
        }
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