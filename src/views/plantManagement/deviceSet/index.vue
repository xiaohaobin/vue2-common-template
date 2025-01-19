<template>
  <div class=" device-set-box base-box-style">
      <el-row class="device-set-section" :style="{height:wrapHeight}">
        <el-col :span="4" class="device-set-section-left-box">
          <diy-tab :list="tabNavList" @tabClick="tabClick" :vertical="true" ref="diyTabDOM"></diy-tab>
        </el-col>
        <el-col :span="20" class="device-set-section-right-box">
            <normal-setting v-if="currTabNav === 1" ref="normalSettingDOM" @setDeviceParam="setDeviceParamFn" :key="normalSettingKey"></normal-setting>
            <!-- <battery-setting v-show="currTabNav === 2" ref="batterySettingDOM" @setDeviceParam="setDeviceParamFn"></battery-setting>
            <regio-setting v-show="currTabNav === 3" ref="regioSettingDOM" @setDeviceParam="setDeviceParamFn"></regio-setting>
            <on-grid-setting v-show="currTabNav === 4" ref="onGridSettingDOM" @setDeviceParam="setDeviceParamFn"></on-grid-setting>
            <anti-backflow-setting v-show="currTabNav === 5" ref="antiBackflowSettingDOM" @setDeviceParam="setDeviceParamFn"></anti-backflow-setting>
            <parallel-setting v-show="currTabNav === 6" ref="parallelSettingDOM" @setDeviceParam="setDeviceParamFn"></parallel-setting>
            <main-params-setting v-show="currTabNav === 7" ref="mainParamsSettingDOM" @setDeviceParam="setDeviceParamFn"></main-params-setting> -->
            <advanced-setting v-if="currTabNav === 8" ref="advancedSettingDOM" @setDeviceParam="setDeviceParamFn" :key="advancedSettingKey"></advanced-setting>
        </el-col>
      </el-row>

      <div class="device-set-footer">
        <common-config-submit :comWidth="comWidth" @onSubmit="onSubmitFn" ref="commonConfigSubmitDOM" @onRead="onRead" @onCancel="onCancel"></common-config-submit>
      </div>
  </div>
</template>

<script>
  import commonConfigSubmit from '@/views/plantManagement/components/commonConfigSubmit'
  import diyTab from '@/components/common/diyTab'
  import advancedSetting from '@/views/plantManagement/deviceSet/form/advancedSetting'  
  import antiBackflowSetting from '@/views/plantManagement/deviceSet/form/antiBackflowSetting'  
  import batterySetting from '@/views/plantManagement/deviceSet/form/batterySetting' 
  import mainParamsSetting from '@/views/plantManagement/deviceSet/form/mainParamsSetting'  
  import normalSetting from '@/views/plantManagement/deviceSet/form/normalSetting' 
  import onGridSetting from '@/views/plantManagement/deviceSet/form/onGridSetting'  
  import parallelSetting from '@/views/plantManagement/deviceSet/form/parallelSetting'  
  import regioSetting from '@/views/plantManagement/deviceSet/form/regioSetting' 
  import { paramObj} from '@/utils/index'
  import { setDeviceParam ,readTLXParam , readINVParam, readMAXParam,newSetDeviceParam, readDeviceParam} from '@/api/deviceSet'
  import { MD5 } from '@/utils/MD5'


  export default {
    // name:"",
    data(){
      return{
        comWidth:'100%',
        currTabNav:1,
        tabNavList:[
          {id:1, name:this.$t('common_setting'), active:true, refName:'normalSettingDOM',nameLangKey:'common_setting'},
          // {id:2, name:"电池设置", active:false, refName:'batterySettingDOM'},
          // {id:3, name:"安规设置", active:false, refName:'regioSettingDOM',hide:true,},
          // {id:4, name:"并离网参数设置", active:false, refName:'onGridSettingDOM'},
          // {id:5, name:"防逆流设置", active:false, refName:'antiBackflowSettingDOM'},
          // {id:6, name:"并机参数设置", active:false, refName:'parallelSettingDOM',hide:true,},
          // {id:7, name:"关键参数设置", active:false, refName:'mainParamsSettingDOM',hide:true,},
          {id:8, name:this.$t('enUfcXYp_DXVYWaIQ_QoJGt'), active:false, refName:'advancedSettingDOM'},
        ],
        wrapHeight:this.containerHeight,
        /**
         * 地址携带参数,包含设备信息【mainId[设备sn]，deviceTypeName[设备类型名]，plantId[电站id]】，容器样式 containerHeight
        */
        urlParam:{},
        normalSettingKey:+new Date()+'_normalSettingKey',
        advancedSettingKey:+new Date()+'_advancedSettingKey',
      }
    },
    components:{
      commonConfigSubmit, 
      diyTab,
      advancedSetting,
      antiBackflowSetting,
      batterySetting,
      mainParamsSetting,
      normalSetting,
      onGridSetting,
      parallelSetting,
      regioSetting,
    },
    provide(){//提供给子组件的参数
        return {
            superParams:this
        }
    },
    // inject: ['superParams'],//父组件提供参数
    props:{
      containerHeight:{
        type:String,
        default:"calc(100vh - 120px)"
      }
    }, 
    // computed:{},   
    watch:{},
    created(){
      
    },
    mounted(){
      //根据外部参数（地址携带），自定义容器高度
      this.resetContainerHeight()
    },
    methods:{
      //根据外部参数（地址携带），自定义容器高度【地址携带参数：containerHeight】,针对其他系统地址传参
      resetContainerHeight(){
        this.urlParam = paramObj(window.location.href)
        // console.log('地质参数', this.urlParam)
        if(this.urlParam.containerHeight) this.wrapHeight = this.urlParam.containerHeight;
      },
      onCancel(){
        let item = this.getCurrComponent();
        if(!this.$refs[item.refName]){
          window.onCancelFnTimer = setTimeout(()=>{
            this.onCancel()
          },250);
          return;
        }
        // if(this.$refs[item.refName].formData.radio === undefined) return this.$baseMessage('请先选择寄存器', 'warning');
        // let registerType = this.$refs[item.refName].formData.radio;
        // if(registerType == 'set_mult_reg') this.$refs[item.refName].isRead = false;
       
        this.$nextTick(()=>{
          this.$refs[item.refName].clearFormData(item);
          clearTimeout(window.onCancelFnTimer);
        })
      },
      //点击确定按钮，触发子组件表单提交,触发 submitForm 函数
      onSubmitFn(){
        let item = this.getCurrComponent();
        if(!this.$refs[item.refName]){
          window.onSubmitFnTimer = setTimeout(()=>{
            this.onSubmitFn()
          },250);
          return;
        }
        if(this.$refs[item.refName].formData.radio === undefined) return this.$baseMessage('请先选择寄存器', 'warning');
        let registerType = this.$refs[item.refName].formData.radio;
        if(registerType == 'set_mult_reg') this.$refs[item.refName].isRead = false;
       
        this.$nextTick(()=>{
          this.$refs[item.refName].submitForm();
          clearTimeout(window.onSubmitFnTimer);
        })
        
      },
      //监听公共读取事件，并进行回写数据
      async onRead(otherData){
        let item = this.getCurrComponent();
        let typeCode = item.id;//定义设置类型
        let res;
        let params = this.getDeviceCommonParam(true);
        let {serialNum, password, deviceType} = params;
        if(this.$refs[item.refName].formData.radio === undefined) return this.$baseMessage('请先选择寄存器', 'warning');
       
        // 高级设置需要加上开始结束地址
        let registerType = this.$refs[item.refName].formData.radio;
        let advancedSetting = {};
        if(registerType == 'set_mult_reg'){
          let startReg = this.$refs[item.refName].formData.advanced_setting_start_address;
          let endReg = this.$refs[item.refName].formData.advanced_setting_end_address;
          if(startReg == '' || !startReg || endReg == '' || !endReg) return;//没有输入开始结束地址不允许继续操作
          this.$refs[item.refName].isRead = true;
          advancedSetting.startAddr = startReg;
          advancedSetting.endAddr = endReg;
        }
        let param = {serialNum, password, deviceType, type: registerType, ...advancedSetting};
        if(otherData) param = {...param, ...otherData};
        res = await readDeviceParam(param);
        
        if(res.code === 200) {
          this.$baseMessage('读取成功', 'success');
          this.blackWriteOnRead(res.data)
        }
      },
      //回写数据
      blackWriteOnRead(data){
        let item = this.getCurrComponent();
        if(!this.$refs[item.refName]){
          window.blackWriteOnReadTimer = setTimeout(()=>{
            this.blackWriteOnRead()
          },250);
          return;
        }
        if(typeof data == "string" && !isNaN(Number(data))){//类型转换
          data = Number(data)
        }
        this.$refs[item.refName].blackWriteForm(data);
        clearTimeout(window.blackWriteOnReadTimer);
      },
      /**
       * 监听子组件发送参数,并下发服务器
       * @param {Object} params 表单主要提交到数据
       * 
      */
      async setDeviceParamFn(params){
        let commonParams = this.getDeviceCommonParam();
        let res = {...params, ...commonParams};
        console.log('下发给后端参数--设置',res)
        await newSetDeviceParam(res)
      },
      //获取设备公共参数
      getDeviceCommonParam(){
        let deviceInfo = this.$store.getters['deviceDetails/getDeviceInfo'];
        deviceInfo = {...deviceInfo, ...this.urlParam};//地址如有传参则覆盖
        if(deviceInfo.mainId === undefined){//用户刷新页面操作，需要重新拿浏览器本地存储
          let deviceDetailsParam = localStorage.getItem('device-details-param');
          if(deviceDetailsParam){
            deviceDetailsParam = JSON.parse(deviceDetailsParam);
            deviceInfo = {...deviceInfo, ...deviceDetailsParam};
          }
        }
        let res = {
          serialNum: deviceInfo.mainId,
          password:MD5( this?.$refs?.commonConfigSubmitDOM?.form?.password || (+new Date())),
          // action:this.getActionByDeviceTypeName(deviceInfo.deviceTypeName),
          deviceType:deviceInfo.deviceTypeName,
        };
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
      //获取子组件
      getCurrComponent(){
        let list = this.tabNavList.filter((item)=>{
          return item.id === this.currTabNav
        });
        return list[0]
      },
      tabClick(item){
        if(item.hide) {
          this.$refs.diyTabDOM.currDiyTabSortChange(this.currTabNav);
          this.tabNavList.forEach((item)=>{
            item.active = item.id === this.currTabNav;
          });
          return this.$functionNotOpenNotice();
        }
        this.currTabNav = item.id;
      },
      todoCommonSubmit(){
        this.$refs.commonConfigSubmitDOM.onSubmit()
      },
      todoCommonRead(param){
        this.$refs.commonConfigSubmitDOM.onRead(param)
      }
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
.device-set-box{
  &.base-box-style{padding: 0;}
  .device-set-footer{
    .common-config-submit{
      border-bottom-left-radius: 8px;
      border-bottom-right-radius: 8px;
    }
  }
  .device-set-section{
    // height: calc(100vh - 120px);    
    .device-set-section-left-box{
      height: 100%;
      padding: 10px;
    }
    .device-set-section-right-box{
      border-left: 1px solid #ddd;
      padding: 10px;
      height: 100%;
      box-sizing: border-box;
      overflow: auto;
    }
  }
}
</style>