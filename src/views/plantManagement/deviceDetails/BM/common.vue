<template>
  <div class="bm-info">
    <common-info :deviceInfo="deviceInfo" :imgUrl="require('@/assets/device/BM.png')" titleText="BMS" ></common-info>

  </div>
</template>

<script>  
  import commonInfo from '@/views/plantManagement/components/commonInfo'  
  import { getBmInfo } from '@/api/device'

  export default {
    // name:"",
    data(){
      return{        
        deviceInfo:[
          {label: this.$t('device_serial_number'), value:'', field:'deviceSn'},
          {label: this.$t('TgqMIqHR_vkMkxRJV_BDMiG'), value:'', field:'lastUpdateTime'},
          {label:this.$t('connection_status_n_ser'), value:'--', isStatusItem:true, field:'lost'},
          {label: this.$t('work_status'), value:1, field:'status'},
          {label: this.$t('bcu_software_version'), value:'', field:'bcuVersion'},
          {label: this.$t('dsp_software_version'), value:'', field:'dspVersion'},

        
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
            let res = await getBmInfo({deviceSn: this.parentParam.mainId});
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
.bm-info .product-img{
  height: 19.3vh;
  max-height: 200px;
}

</style>