<template>
  <div class="meter-info">
    <common-info :deviceInfo="deviceInfo" :imgUrl="require('@/assets/device/meter.png')" :titleText="$t('LezBquOK_fLfnZITJ_dRQHd')" ></common-info>

    <!-- <div class="device-img-box pd-10">
      <p class="fs-16 mb-15">电表</p>
      <div class="flex-center">
        <img src="../../../../assets/device/meter.png" alt="meter Image" srcset="" class="product-img">
      </div>
    </div>

    <div class="device-info-box pd-10">
      <p class="device-info-title">设备信息</p>
      <div>
        <ul class="flex-wrap">
          <li class="w-100 col-param mb-15" v-for="(item,index) in deviceInfo" :key="index">
            <span class="fs-14"> {{ item.langKey ? $t(item.langKey) : item.label }}： </span> 
            <b v-if="!item.isStatusItem" class="fs-16">
              <router-link :to="item.routerName" v-if="item.routerName">{{ item.value }}</router-link>
              <span v-else >{{ $baseUnit.nullToEmpty(item.value) }}</span>

              <span class="ml-5 fs-12" v-if="item.unit" style="font-weight: normal;">{{ item.unit }}</span>
            </b>
            <status-dom v-else :deviceStatus="item.value" :showDots="true" ></status-dom>              
                          
          </li>
        </ul>
      </div>
    </div> -->

  </div>
</template>

<script>  
  import commonInfo from '@/views/plantManagement/components/commonInfo'  
  import { getMeterInfo } from '@/api/device'

  export default {
    // name:"",
    data(){
      return{        
        deviceInfo:[
          {label: this.$t('device_serial_number'), value:'', field:'deviceSn'},
          {label: this.$t('TgqMIqHR_vkMkxRJV_BDMiG'), value:'', field:'lastUpdateTime'},
          {label:this.$t('connection_status_n_ser'), value:'--', isStatusItem:true, field:'lost'},
          // {label:this.$t('device_type'), value:'CHNT_THREE' , field:'deviceType'},
          {label:this.$t('device_model'), value:'', field:'model'},
          // {label: this.$t('khisyJfB_LVqzryjn_OAQeG'), value:'', field:'outOfWarranty'},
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
            let res = await getMeterInfo({deviceSn: this.parentParam.mainId});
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
.meter-info .product-img{
  height: 21vh;
  max-height: 217px;
}

</style>