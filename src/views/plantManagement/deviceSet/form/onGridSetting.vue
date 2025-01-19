<template>
  <div>
    <div class="mg-10" >
              <el-form ref="elForm" :model="formData" :rules="rules" size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form">                                

                <div class="radio-item">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan">
                      <el-form-item label="">
                        <el-radio v-model="formData.radio" :label="radioOptions[0].value">离网使能</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col :span="formItemColSpan" class="text-r">
                      <el-form-item prop="off_grid_enable" label="">
                        <el-select v-model="formData.off_grid_enable" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[0].value" :id="getMD5Id('off_grid_enable')">
                            <el-option v-for="(item, index) in offGridEnableOptions" :key="index" :label="item.label" :value="item.value"
                              :disabled="item.disabled"></el-option>
                          </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>

                <div class="radio-item">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan">
                      <el-form-item label="">
                        <el-radio v-model="formData.radio" :label="radioOptions[1].value">离网电压</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col :span="formItemColSpan" class="text-r">
                      <el-form-item prop="off_grid_voltage" label="">
                        <el-select v-model="formData.off_grid_voltage" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[1].value" :id="getMD5Id('off_grid_voltage')">
                            <el-option v-for="(item, index) in offGridVoltageOptions" :key="index" :label="item.label" :value="item.value"
                              :disabled="item.disabled"></el-option>
                          </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>

                <div class="radio-item">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan">
                      <el-form-item label="">
                        <el-radio v-model="formData.radio" :label="radioOptions[2].value">离网频率</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col :span="formItemColSpan" class="text-r">
                      <el-form-item prop="off_grid_frequency" label="">
                        <el-select v-model="formData.off_grid_frequency" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[2].value" :id="getMD5Id('off_grid_frequency')">
                            <el-option v-for="(item, index) in offGridFrequencyOptions" :key="index" :label="item.label" :value="item.value"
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

  export default {
    // name:"",
    mixins: [mixins],
    data(){
      return{
        formData:{
          radio: undefined,
          off_grid_enable:1,//离网使能
          off_grid_voltage:0,//离网电压
          off_grid_frequency:0,//离网频率
        },
        offGridVoltageOptions:[
          {value: 0, label: '230V'},
          {value: 1, label: '208V'},
          {value: 2, label: '240V'},
        ],
        offGridFrequencyOptions:[
          {value: 0, label: '50Hz'},
          {value: 1, label: '60Hz'},
        ],
        // 配置传递到服务器的id和对应项字段
        radioOptions:[
          {
            label:'离网使能', labelLangKey: 'OyOJbgxn_iXjfwwPE_ueqjN',
            "value": "off_grid_enable",
            "formField":"off_grid_enable"
          },
          {
            label:'离网电压', labelLangKey: 'oIFboIBE_haNexWfM_fqjwg',
            "value": "off_grid_voltage",
            "formField":"off_grid_voltage"
          },
          {
            label:'离网频率', labelLangKey: 'kcRZZcry_UBxriGpm_EPUiE',
            "value": "off_grid_frequency",
            "formField":"off_grid_frequency"
          }
        ],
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
      offGridEnableOptions(){
        return [
          {value:1, label:this.$t('bwWZeLSf_PNWuzKWj_xrEAq')},
          {value:0, label: '不使能', "labelLangKey": "XnrAYgwL_AcNHNTJy_ncJux",},
        ]
      },      
      rules(){
        return {
          off_grid_voltage: [{
            required: this.formData.radio == this.radioOptions[1].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
          off_grid_enable:[{
            // validator:comValidFn,
            required: this.formData.radio == this.radioOptions[0].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
          off_grid_frequency:[{
            // validator:comValidFn,
            required: this.formData.radio == this.radioOptions[2].value,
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