<template>
  <div class="inverter-info">
    <common-info :deviceInfo="deviceInfo" :imgUrl="require('@/assets/device/inverter.png')" :titleText="$t('inverter_n_ser')" ></common-info>

  </div>
</template>

<script>  
  import commonInfo from '@/views/plantManagement/components/commonInfo'  
  // import {getTlxInfo, getMaxInfo, getInvInfo, getDeviceInfoByType} from '@/api/device'
  import { deviceDetailsInverterMixins } from '@/views/plantManagement/minxins/device-details-inverter-mixins'

  export default {
    // name:"",
    mixins:[deviceDetailsInverterMixins],
    data(){
      return{        
        deviceInfo:[
          {label: this.$t('device_serial_number'), value:'', field:'deviceSn', langKey:'device_serial_number'},
          // {label:this.$t('device_type'), value:'逆变器' , field:'deviceType'},
          {label:this.$t('connection_status_n_ser'), value:'--', isStatusItem:true, field:'lost', langKey:'connection_status_n_ser'},
          {label: this.$t('work_status'), value:'--', field:'statusDesc', langKey:'work_status'},
          {label:this.$t('device_model'), value:'', field:'model', langKey:'device_model'},
          {label: this.$t('TgqMIqHR_vkMkxRJV_BDMiG'), value:'', field:'lastUpdateTime', langKey:'TgqMIqHR_vkMkxRJV_BDMiG'},

          // {label: this.$t('khisyJfB_LVqzryjn_OAQeG'), value:'', field:'outOfWarranty'},
          {label: this.$t('rated_power'), value:'', field:'ratedPower', unit:'W', langKey:'rated_power'},
        ],
        chart:null,
        // parentParam:{}
      }
    },
    components:{commonInfo},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    computed:{
     
    },   
    watch:{},
    created(){
      this.$store.dispatch('deviceDetails/setSnByDeviceInfo',this.deviceInfo);//
    },
    mounted(){
      this.getDetailsData((res)=>{
          res.data['lost'] = res.data['lost']  ? -1 : 1;
          this.deviceInfo.forEach(item => {
            if(item.field == 'deviceType') item.value = item.value + '('+ this.parentParam.deviceTypeName +')';
            for(let i in res.data) {
              if(item.field == i) item.value = res.data[i]
            }
          });
      })
    },
    methods:{
     
    },
    destroyed(){//注销监听器和图表，防止内存过意
     
    },
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" >
.inverter-info .product-img{
  height: 21vh;
  max-height: 220px;
}
</style>