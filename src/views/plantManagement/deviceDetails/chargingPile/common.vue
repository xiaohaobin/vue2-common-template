<template>
  <div class="chare-info">
    <common-info :deviceInfo="deviceInfo" :imgUrl="require('@/assets/device/chargingPile.png')" :titleText="$t('cdp_Charging_pile_n_ser')" ></common-info>   

  </div>
</template>

<script>  
  import commonInfo from '@/views/plantManagement/components/commonInfo'  

  export default {
    // name:"",
    data(){
      return{        
        deviceInfo:[
          {label: this.$t('device_serial_number'), value:'S123456', field:'sn'},
          {label: this.$t('TgqMIqHR_vkMkxRJV_BDMiG'), value:'2024-12-12 12:12', field:'updateDate'},
          {label:this.$t('connection_status_n_ser'), value:'--', isStatusItem:true, field:'status'},
          {label:this.$t('device_type'), value:this.$t('cdp_Charging_pile_n_ser') , field:'model'},
          {label:this.$t('device_model'), value:'shineMasterX', field:'deviceModel'},
          {label: this.$t('IWtZobRU_CbZzFsZh_DkeFX') , value:'396', field:'address'},
          {label: this.$t('khisyJfB_LVqzryjn_OAQeG'), value:'2024-12-12', field:'serviceEndDate'},
          {label: this.$t('bSndrBQo_hJTkazIC_bPdKU'), value:'sds396', field:'version'},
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
      deviceInfoLabel(){
        return [
          {label: this.$t('device_serial_number')},
          {label: this.$t('TgqMIqHR_vkMkxRJV_BDMiG')},
          {label:this.$t('connection_status_n_ser')},
          {label:this.$t('device_type'), },
          {label:this.$t('device_model'), },
          {label: this.$t('IWtZobRU_CbZzFsZh_DkeFX') },
          {label: this.$t('khisyJfB_LVqzryjn_OAQeG')},
          {label: this.$t('bSndrBQo_hJTkazIC_bPdKU'),},
        ]
      }
    },   
    watch:{},
    created(){
      this.$store.dispatch('deviceDetails/setSnByDeviceInfo',this.deviceInfo);//异步操作
    },
    mounted(){
      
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
.chare-info .product-img{
  height: 15.8vh;
  max-height: 163px;
}

</style>