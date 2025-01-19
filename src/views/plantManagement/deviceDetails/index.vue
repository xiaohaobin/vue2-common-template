<template>
  <div>
    <el-breadcrumb separator-class="el-icon-arrow-right" class="mb-15">
      <el-breadcrumb-item :to="{ path: '/plantManagement/deviceList' }">{{ $t('xVMDqYsA_CvvAtSbE_lWGxF') }}</el-breadcrumb-item>
      <el-breadcrumb-item>{{ $t('QmUNfgBD_FjTjzgaI_VFRUn') }}</el-breadcrumb-item>
      <el-breadcrumb-item v-if="pageType && pageType != ''">{{ getLabelByDeviceType(pageType) }}</el-breadcrumb-item>
       
    </el-breadcrumb>

    <el-row  class="device-module-box device-details-content">
      <!-- 左边电站设备关系树 sss -->
        <el-col :span="5"  v-show="!isFold" >
          <device-left-module @treeNodeClick="treeNodeClickFn" @foldEvent="foldEventFn" ref="deviceLeftModuleDOM"></device-left-module>
        </el-col>
        <!-- 左边电站设备关系树 eee -->
       

        <!-- 右边 tab（基础信息、设备设置、历史信息、故障信息）sss -->
        <el-col :span="rightModuleSpan" class="flex-flex-start" :key="rightModuleSpanKey">
            <div class="expand-box flex-center-end" v-if="isFold">
              <div class="expand-box-div">
                <el-link :underline="false" :title="$t('fubQfncU_FWCtCGSt_XyqGA')" @click="expandEvent"><svg class="iconpark-icon"><use href="#zhankai"></use></svg></el-link>
              </div>
            </div>          
            <div :class="isFold ? 'w-100-52' : 'w-100'" class="pd-20 details-container">
              <datalogDetails v-if="pageType === 'datalogDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType"></datalogDetails>
              <batteryDetails v-if="pageType === 'batteryDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType"></batteryDetails>
              <BMDetails v-if="pageType === 'BMDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType"></BMDetails>
              <chargingPileDetails v-if="pageType === 'chargingPileDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType"></chargingPileDetails>
              <envDetails v-if="pageType === 'envDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType"></envDetails>
              <GroboostDetails v-if="pageType === 'GroboostDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType"></GroboostDetails>
              <inverterDetails v-if="pageType === 'inverterDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType" ref="inverterDetailsDOM"></inverterDetails>
              <meterDetails v-if="pageType === 'meterDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType"></meterDetails>
              <storageDetails v-if="pageType === 'storageDetails'" :params="params" @detailsTabClick="detailsTabClickFn" :tabType="currTabType" ref="storageDetailsDOM"></storageDetails>
            </div>
            
        </el-col>
        <!-- 右边 tab（基础信息、设备设置、历史信息、故障信息）eee -->

    </el-row>   
  </div>
</template>

<script>
  
  import deviceLeftModule from '@/views/plantManagement/components/deviceLeftModule'  

  import datalogDetails from '@/views/plantManagement/deviceDetails/datalog/index' 
  import batteryDetails from '@/views/plantManagement/deviceDetails/battery/index'  
  import BMDetails from '@/views/plantManagement/deviceDetails/BM/index' 
  import chargingPileDetails from '@/views/plantManagement/deviceDetails/chargingPile/index' 
  import envDetails from '@/views/plantManagement/deviceDetails/env/index'  
  import GroboostDetails from '@/views/plantManagement/deviceDetails/Groboost/index' 
  import inverterDetails from '@/views/plantManagement/deviceDetails/inverter/index' 
  import meterDetails from '@/views/plantManagement/deviceDetails/meter/index' 
  import storageDetails from '@/views/plantManagement/deviceDetails/storage/index' 

  export default {
    // name:"",
    data(){
      return{       
        tabActiveName:'info',
        parentParam:{},//父页面传递参数
        pageType:'',
        params:{},
        isFold:false,
        rightModuleSpan:19,
        rightModuleSpanKey:+new Date(),
        currTabType:'info',//当前子模块 tab 类型
      }
    },
    components:{
      deviceLeftModule,
      datalogDetails,
      batteryDetails,
      BMDetails,
      chargingPileDetails,
      envDetails,
      GroboostDetails,
      inverterDetails,
      meterDetails,
      storageDetails,
    },
    provide(){//提供给子组件的参数
        return {
            superParams:this
        }
    },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    // computed:{},   
    watch:{
      isFold(n,o){
        this.$nextTick(()=>{
          this.rightModuleSpanKey = (+ new Date()) + 'rightModuleSpanKey'
        })
      },
    
    },
    created(){

      if(JSON.stringify(this.$route.params) == '{}'){
        let p = localStorage.getItem('device-details-param');
        if(p) this.parentParam = JSON.parse(p)
      }else{
        this.parentParam = this.$route.params;
      } 

      if(!this.parentParam.mainId){
        this.$router.push(
          { path: '/plantManagement/deviceList' }
              // {path:"/"}//指定跳转到某个嵌套子页面
        );
      }

      this.currTabType = 'info';//默认加载子组件的第一个tab
      this.params = this.parentParam;
      this.pageType = this.parentParam.detailsPageRouterPath;

      this.$store.dispatch('deviceDetails/setDeviceInfo',this.params);      
    },
    mounted(){
     
    },
    methods:{
      treeNodeClickFn(params){
       
        this.currTabType = 'info';//默认加载子组件的第一个tab
        this.params = params[0];
        this.$store.dispatch('deviceDetails/setDeviceInfo',this.params);//异步操作

        if(this.pageType == params[0].detailsPageRouterPath){
          console.log('点击同一种类型的组件', params[0].detailsPageRouterPath)
          this.pageType = '';
        }
        this.$nextTick(()=>{          
          this.pageType = params[0].detailsPageRouterPath;          
        });        

      },
      foldEventFn(){
        this.isFold = true;
        this.rightModuleSpan = 24;
      },
      expandEvent(){
        this.isFold = false;
        this.rightModuleSpan = 19;
      },
      // 子组件详情页tab切换
      detailsTabClickFn(tabType){
        this.currTabType = tabType;
      },
      //面包屑模块细化处理现实
      getLabelByDeviceType(pageType){
        let list = this.$store.getters['common/getDeviceTypeList'];
        let currDeviceInfo = localStorage.getItem('device-details-param');
        if(currDeviceInfo) currDeviceInfo = JSON.parse(currDeviceInfo);

        let devices = list.filter((item)=>{
          if(currDeviceInfo?.deviceType){
            return (item.value == currDeviceInfo.deviceTypeName && item.detailsPageRouterPath === (pageType || this.pageType));
          }else{
            return item.detailsPageRouterPath === (pageType || this.pageType)
          }
          
        });
        return  devices[0]?.labelLangKey ? this.$t(devices[0]?.labelLangKey) : devices[0]?.label;
      }
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      
    },
 }
</script>

<style lang="scss" >
.base-box-style{ 
  #chartsBox{width: 100%;height: 500px;}
  .statistics-ul-item{
    box-sizing: border-box;
    font-size: 14px;
    
    .statistics-ul-item-line{
      margin: 20px 30px 0px 30px;
      height: 3em;
    }
    .statistics-ul-item-div{
      width: calc(100% - 21px);
      text-align: center;
    }
  }

}
.device-module-box{
  .device-details-content-left{
    border-right: 1px solid $Gray-4;
  }
  background-color: $base-page-module-color;
  border-radius: 8px;
  // padding: 8px;
  box-sizing: border-box;
  // padding-top: 10px;
  padding-bottom: 0;
  .expand-box{
    border-right: 1px solid $Gray-5;
    width: 52px;
    height: $base-device-details-left-module-height;
    .expand-box-div{
      border-top: 1px solid $Gray-5;
      width: 100%;
      text-align: center;
      padding: 10px 20px;
    }
  }
  .details-container{
    box-sizing: border-box;
    &.w-100-52{
      max-height: calc(100% - 52px);
      width: 100%;
    }
  }
}
.col-param{
  display: flex;
  display: -webkit-flex;
  flex-direction: row;
  line-height: 27px;
}
</style>