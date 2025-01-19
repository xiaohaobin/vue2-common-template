<template>
  <div>
    <div class="device-img-box pd-10">
      <p class="fs-16 mb-15">{{ titleText }}</p>
      <div class="flex-center">
        <img :src="imgUrl" alt="dataLog Image" srcset="" class="product-img">
      </div>
    </div>

    <div class="device-info-box pd-10">
      <p class="device-info-title">{{ $t('device_info') }}</p>
      <div>
        <ul class="flex-wrap">
          <li class="w-100 col-param mb-15 flex-wrap " v-for="(item,index) in deviceData" :key="index">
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
    </div>

  </div>
</template>

<script>
  import statusDom from '@/components/common/statusDom'

  export default {
    // name:"",
    data(){
     return {
        deviceData:this.deviceInfo,
     }
    },
    components:{statusDom},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{
      deviceInfo:{
        type:Array,
        default:[]
      },
      titleText:{
        type:String,
        default:''
      },
      imgUrl:{
        type:String,
        default:''
      }
    }, 
    // computed:{},   
    watch:{

    },
    created(){},
    mounted(){
      console.log('this.deviceInfo',this.deviceInfo)
    },
    methods:{
     
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
</style>