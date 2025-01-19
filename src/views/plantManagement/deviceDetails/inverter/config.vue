<template>
  <div class="base-box-style border base-box-style-max-height">
    <!-- 原本逆变器设置页（少量参数） -->
    <!-- <inverter-set v-if="isTLX"></inverter-set> -->

    <!-- 设备设置页【分多种类别】 -->
    <!-- <device-set :containerHeight="'calc(84vh - 84px)'" v-else></device-set> -->

    <!-- 4.0.3版本统一这个 -->
    <device-set :containerHeight="'calc(84vh - 84px)'"  :key="deviceSetDOM"></device-set>
  </div>
</template>

<script>
  // import inverterSet from './inverterSet'
  import deviceSet from '@/views/plantManagement/deviceSet/index' 
  import { deviceDetailsInverterMixins } from '@/views/plantManagement/minxins/device-details-inverter-mixins'

  export default {
    // name:"",
    mixins:[deviceDetailsInverterMixins],
    data(){
      return{
        isTLX:false,
        show:true,
        deviceSetDOM:+new Date()+ '_deviceSetDOM'
      }
    },
    components:{ deviceSet},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    // computed:{},   
    watch:{},
    created(){
      // 临时功能，判断是否tlx，tlx设置项不改，沿用之前的功能
      this.isTLXDevice();
     
    },
    mounted(){
      this.getDetailsData()

    },
    methods:{
      // 临时功能，判断是否tlx，tlx设置项不改，沿用之前的功能
      isTLXDevice(){
        let deviceInfo = this.$store.getters['deviceDetails/getDeviceInfo'];
        this.isTLX = deviceInfo.deviceTypeName == 'tlx';
      }
    },
    destroyed(){
      
    },
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>
<style lang="scss" scoped>

</style>