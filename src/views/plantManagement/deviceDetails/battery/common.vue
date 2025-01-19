<template>
  <div class="battery-info">
    <common-info :deviceInfo="deviceInfo" :imgUrl="require('@/assets/device/battery.png')" titleText="BMS" ></common-info>

   
  </div>
</template>

<script>  
  import commonInfo from '@/views/plantManagement/components/commonInfo'  
  import {getBdcInfo} from '@/api/device'

  export default {
    // name:"",
    data(){
      return{        
        deviceInfo:[
          {label: this.$t('device_serial_number'), value:'', field:'deviceSn'},
          // {label:this.$t('device_type'), value:'电池' , field:'deviceType'},
          {label:this.$t('connection_status_n_ser'), value:'--', isStatusItem:true, field:'lost'},
          {label: this.$t('work_status'), value:1, field:'status'},
          {label:this.$t('device_model'), value:'', field:'model'},
          {label: this.$t('TgqMIqHR_vkMkxRJV_BDMiG'), value:'', field:'lastUpdateTime'},
          // {label: this.$t('khisyJfB_LVqzryjn_OAQeG'), value:'', field:'outOfWarranty'},
          {label: this.$t('rated_capacity'), value:'', field:'ratedEnergy', unit:'kWh'},
          {label: this.$t('monitor_software_version'), value:'', field:'monitorVersion'},
          {label: this.$t('dsp_software_version'), value:'', field:'dspVersion'},
          // {label: '模块数量', value:'', field:'bmNum',routerName:'BMDetails'},
          // {label: '数据更新间隔', value:'5', field:'dataUpdateInterval'},
          // {label: '固件版本', value:'7.12.2', field:'firmwareVersion'},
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
            let res = await getBdcInfo({deviceSn: this.parentParam.mainId, flag:this.parentParam.flag});
            res.data['lost'] = res.data['lost']  ? -1 : 1;
            this.deviceInfo.forEach(item => {
              for(let i in res.data) {
                if(item.field == i) item.value = res.data[i]
              }
            });
          }
        } catch (error) {
          console.error('获取设备详情失败', error)
        }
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

<style lang="scss" >
.battery-info .product-img{
  height: 8vh;
  max-height: 83px;
}

</style>