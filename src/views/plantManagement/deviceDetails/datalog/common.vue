<template>
  <div class="datalog-info">
    <common-info :deviceInfo="deviceInfo" :imgUrl="require('@/assets/device/datalog.png')" :titleText="$t('device_collector')" ></common-info>


  </div>
</template>

<script>
  import commonInfo from '@/views/plantManagement/components/commonInfo'  
  import {getDatalogInfo} from '@/api/device'
  

  export default {
    // name:"",
    data(){
      return{
        deviceInfo:[
          {label: this.$t('device_serial_number'), value:'', field:'datalogSn', langKey:'device_serial_number'},
          {label:this.$t('device_type'), value:this.$t('device_collector') , field:'deviceType',langKey:'device_type'},
          {label:this.$t('connection_status_n_ser'), value:'--', isStatusItem:true, field:'lost', langKey:'connection_status_n_ser'},
          // {label: this.$t('work_status'), value:1, field:'workStatus'},
          {label:this.$t('device_model'), value:'', field:'model', langKey:'device_model'},
          {label: this.$t('ip_port'), value:'', field:'ipPort', langKey:'ip_port'},//'IP及端口号'
          {label: this.$t('khisyJfB_LVqzryjn_OAQeG'), value:'', field:'outOfWarranty', langKey:'khisyJfB_LVqzryjn_OAQeG'},
          {label: this.$t('sfCEMZJD_nhZUNhdt_AOcJg'), value:'', field:'interval', langKey:'sfCEMZJD_nhZUNhdt_AOcJg'},     //'数据更新间隔'     
          {label: this.$t('TgqMIqHR_vkMkxRJV_BDMiG'), value:'', field:'lastUpdateTime', langKey:'TgqMIqHR_vkMkxRJV_BDMiG'},
          {label: this.$t('firmware_version'), value:'', field:'firmwareVersion', langKey:'firmware_version'},//'固件版本'
          {label: this.$t('collector_signal_quality') , value:'', field:'signal', langKey:'collector_signal_quality'}//'信号强度'
        ],
        chart:null,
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
      this.$store.dispatch('deviceDetails/setSnByDeviceInfo',this.deviceInfo);//异步操作
     
    },
    mounted(){
      this.getDetailsData()
    },
    methods:{
      async getDetailsData(){
        try {
          let p = localStorage.getItem('device-details-param');
          if(p) {
            this.parentParam = JSON.parse(p);
            let res = await getDatalogInfo({datalogSn: this.parentParam.mainId});
            res.data['lost'] = res.data['lost']  ? -1 : 1;
            this.deviceInfo.forEach(item => {
              for(let i in res.data) {
                if(item.field == i) item.value = res.data[i]
              }
            });
          }
        } catch (error) {
          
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

<style lang="scss" >
.datalog-info .product-img{
  height: 20vh;
  max-height: 208px;
}
</style>