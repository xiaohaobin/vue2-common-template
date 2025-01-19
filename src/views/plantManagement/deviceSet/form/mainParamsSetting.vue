<template>
  <div>   
    <div class="mg-10" >
      <el-form ref="elForm" :model="formData" :rules="rules" size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form">                               

      <div class="radio-item">                  
        <el-row class="w-100">
          <el-col :span="radioLabelColSpan">
            <el-form-item label="">
              <el-radio v-model="formData.radio" :label="radioOptions[0].value">电池接入类型</el-radio>
            </el-form-item>
          </el-col>
          <el-col :span="formItemColSpan" class="text-r">
            <el-form-item prop="Battery_access_type" label="">
              <el-select v-model="formData.Battery_access_type" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[0].value" style="width:93%"
              :id="getMD5Id('Battery_access_type')" >
                  <el-option v-for="(item, index) in Battery_access_type_options" :key="index" :label="item.label" :value="item.value"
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
              <el-radio v-model="formData.radio" :label="radioOptions[1].value">功率不平衡控制使能</el-radio>
            </el-form-item>
          </el-col>
          <el-col :span="formItemColSpan" class="text-r">
            <el-form-item prop="Power_imbalance_control_enable" label="">
              <el-select v-model="formData.Power_imbalance_control_enable" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[1].value" style="width:93%"
              :id="getMD5Id('Power_imbalance_control_enable')">
                  <el-option v-for="(item, index) in commonEnableOptions" :key="index" :label="item.label" :value="item.value"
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
              <el-radio v-model="formData.radio" :label="radioOptions[2].value">通讯地址</el-radio>
            </el-form-item>
          </el-col>

          <el-col :span="formItemColSpan" class="text-r">
            <el-form-item label="" prop="MailingAddress">
              <el-input-number v-model="formData.MailingAddress" :placeholder="$t('input_hint')"  
                      :min="0" 
                      :max="undefined" 
                      :controls="false" 
                      :precision="0" 
                      :name="getMD5Id('MailingAddress')"
                      style="width:100%"
                      :disabled="formData.radio != radioOptions[2].value" ></el-input-number>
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
          Battery_access_type:1,//电池接入类型
          Power_imbalance_control_enable:0,//功率不平衡控制使能
          MailingAddress:1
        },
        // 配置传递到服务器的id和对应项字段
        radioOptions:[
          {
            "label": "电池接入类型",
            "value": "Battery_access_type",
            "formField":"Battery_access_type"
          },
          {
            "label": "功率不平衡控制使能",
            "value": "Power_imbalance_control_enable",
            "formField":"Power_imbalance_control_enable"
          },
          {
            "label": "通讯地址",
            "value": "MailingAddress",
            "formField":"MailingAddress"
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
      Battery_access_type_options(){
        return [
          {value:1, label:'锂电池'},
          {value:0, label:'铅酸电池'},
        ]
      },            
      rules(){
        return {
          Battery_access_type: [{
            required: this.formData.radio == this.radioOptions[0].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
          Power_imbalance_control_enable:[{
            required: this.formData.radio == this.radioOptions[1].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
          MailingAddress:[{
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