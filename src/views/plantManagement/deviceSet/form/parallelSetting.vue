<template>
  <div>
    <div class="mg-10" >
              <el-form ref="elForm" :model="formData" :rules="rules" size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form">                
                
                <div class="radio-item">
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" :label="radioOptions[0].value">并机使能</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col :span="formItemColSpan" class="text-r">
                      <el-form-item prop="parallelSetting" label="">
                        <el-select v-model="formData.parallelSetting" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[0].value" 
                        :id="getMD5Id('parallelSetting')" >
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
  export default {
    // name:"",
    mixins:[mixins],
    data(){
      return{
        formData:{
          radio: undefined,
          parallelSetting:1,//单机防逆流使能
        },
        // 配置传递到服务器的id和对应项字段
        radioOptions:[
          {
            label:'并机使能', labelLangKey: 'hhcPwtWT_vxWDNAiX_nXmCd',
            "value": "parallelSetting",
            "formField":"parallelSetting"
          },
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
      rules(){
        return {
          parallelSetting: [{
            required: this.formData.radio == this.radioOptions[0].value,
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