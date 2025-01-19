<template>
  <div class="base-box-style border base-box-style-max-height">
      <el-row :gutter="20" class="base-box-style-box">
          <el-col :span="7" class="right-box has-right-border">
              <common-base></common-base>
          </el-col>

          <el-col :span="17" class="pd-20 ">
            <div class="flex-space-between">
              <div class="fs-16 ml-10 mr-10">{{ $t('amVeHfvu_llVlidlv_ithio') }}</div>              
            </div>

            <div class="mt-30 ml-10 mr-10" >
              <el-form ref="elForm" :model="formData" :rules="rules" size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form">
                <div class="radio-item">
                  <el-row class="w-100">
                    <el-col :span="8">
                      <el-form-item label="">
                        <el-radio v-model="formData.radio" :label="radioOptions[0].value">{{ $t('RYrMqAKQ_BZalybPT_tGWEn') }}</el-radio>
                      </el-form-item>
                    </el-col>

                    <el-col :span="12">
                      <el-form-item prop="setDatalogParam" label="">
                        <!-- <el-select v-model="formData.setDatalogParam" placeholder="请选择域名" clearable :disabled="formData.radio != radioOptions[0].value" >
                            <el-option v-for="(item, index) in hostNameOptions" :key="index" :label="item.label" :value="item.value"
                              :disabled="item.disabled"></el-option>
                          </el-select> -->
                          <el-input v-model="formData.setDatalogParam" :placeholder="$t('qGTXCvpx_wzLUHaQJ_RIQcx')"></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>
                
                <div class="radio-item">
                  <el-row class="w-100">
                    <el-col :span="8">
                      <el-form-item label="">
                        <el-radio v-model="formData.radio" :label="radioOptions[1].value">{{ $t('kNAyOkje_gVLYomFf_MZOCG') }}</el-radio>
                      </el-form-item>
                    </el-col>

                    <el-col :span="12">
                      <el-form-item prop="restartDatalog" label="">
                        <el-select v-model="formData.restartDatalog" :placeholder="$t('select_hint')" :disabled="formData.radio != radioOptions[1].value" >
                            <el-option v-for="(item, index) in enabledList" :key="index" :label="item.label" :value="item.value"
                              :disabled="item.disabled"></el-option>
                          </el-select>
                      </el-form-item>
                    </el-col>
                  </el-row>
                  
                </div>
                
              </el-form>

            </div>

          </el-col>

          <common-config-submit :comWidth="comWidth" @onSubmit="onSubmitFn" ref="commonConfigSubmitDOM" @onRead="onRead"></common-config-submit>
      </el-row>
  </div>
</template>

<script>
  import commonBase from './common'
  import commonConfigSubmit from '@/views/plantManagement/components/commonConfigSubmit'
  import {setDatalogParam, readDatalogParam} from '@/api/deviceSet'
  import { MD5 } from '@/utils/MD5'

  export default {
    // name:"",
    data(){
      // const comValidFn = function(rule, value, callback){
      //   value = value + "";
      //   value = value.trim();
      //   if (!value && value !== 0) {
      //     if(_this.demandForm.enable == 0) return callback();
      //    return callback( new Error( _this.$t('common.notNull')) );
      //   }else{
      //     var b = validNumFn(value,1,5000);
      //     if(b){
      //       console.log("bbb",b);
      //        callback();
      //     }else{
      //        return callback(new Error(_this.$t('systemSetting.inputRange') + '：'+ 1 + "~" +5000));
      //     }
      //   }
      // };

      return{
        formData: {
          radio: undefined,
          setDatalogParam:undefined,
          restartDatalog:1
        },        
        //配置传递到服务器的id和对应项字段
        radioOptions: [{
          "label": this.$t('RYrMqAKQ_BZalybPT_tGWEn'),
          "value": "1",
          "formField":"setDatalogParam"
        }, {
          "label": this.$t('kNAyOkje_gVLYomFf_MZOCG'),//"重启",
          "value": "2",
          "formField":"restartDatalog"
        }],        
        hostNameOptions: [{
          "label": "server.growatt.com",
          "value": "1"
        }, {
          "label": "server-cn.growatt.com",
          "value": "2"
        }],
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
      enabledList(){
        return [
          {label:this.$t('bwWZeLSf_PNWuzKWj_xrEAq'), value:1},
          // {label:'非使能', value:0},
        ]
      },
      rules(){
        return {
          restartDatalog: [{
            required: this.formData.radio == this.radioOptions[1].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
          setDatalogParam:[{
            // validator:comValidFn,
            required: this.formData.radio == this.radioOptions[0].value,
            message: this.$t('common.notNull'),
            trigger: 'change'
          }],
        }
      },
    },   
    watch:{},
    created(){},
    mounted(){
     
    },
    methods:{
      submitForm() {
        this.$refs['elForm'].validate(valid => {
          if (!valid) return;
          this.setDatalogParam()
          // TODO 提交表单
        })
      },
       getSubmitData(noRadio){
        let deviceInfo = this.$store.getters['deviceDetails/getDeviceInfo'];
        if(noRadio){
          return {
            dataLogSn:deviceInfo.mainId,
            password:MD5( this.$refs.commonConfigSubmitDOM.form.password )
          }
        }
        let list = this.radioOptions.filter((item)=>{
          return this.formData.radio == item.value;
        });
        let field = list[0].formField;
        
        return {
          action: field,
          value: this.formData[field],
          dataLogSn:deviceInfo.mainId,
          password:MD5( this.$refs.commonConfigSubmitDOM.form.password )
        }
      },
      resetForm() {
        this.$refs['elForm'].resetFields()
      },
      onSubmitFn(){
        this.submitForm()
      },
      //设置参数提交请求
      async setDatalogParam(){
        let params = this.getSubmitData();
        console.log("..................",params)
        await setDatalogParam(params)
      },
      async onRead(){
        let params = this.getSubmitData(true);
        let {dataLogSn, password} = params;
        let res = await readDatalogParam({dataLogSn, password});
        if(res.code === 200) this.formData.setDatalogParam = res.data;
      }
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

.base-box-style{  
  .radio-item>div:first-child{min-width: 120px;}

  .base-box-style-box>div.has-left-border{
    border-left:1px solid #ddd;
    height: 100%;
  }
  .right-box{
    overflow: auto;
    height: 100%;
  }
}
</style>