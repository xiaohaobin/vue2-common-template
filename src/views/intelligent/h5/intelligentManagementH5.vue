<template>
  <div :loading="loading"  id="intelligentManagementH5">
    <step-index @finished="createdFinished" ref="stepIndexDOM" :key="stepIndexDOMKey" v-if="showModule" :plantId="params.plantId ? parseInt(params.plantId) : 0"></step-index>
  </div>
</template>

<script>
  import stepIndex from '@/views/intelligent/components/stepIndex.vue'
  import {appUserMinxins} from '@/utils/appUserMinxins'

  /**
   * 智能调度创建计划H5页面
   * app调用，地址需要传输token，language，plantId
   * @param {String} token 用户登录token
   * @param {String} language 语言标识 参考本系统标识
   * @param {String} plantId 电站id【编辑计划的时候用得到】
   * 
   * APP和h5通讯协议：
   * h5创建计划完全成功之后下发APP
   * 协议关键方法：createdFinished 
   * */ 
  export default {
    // name:"",
    mixins:[appUserMinxins],
    data(){
      return{
        loading:false,
        showModule:false,
        stepIndexDOMKey:+new Date(),
        plantIdOptions:[],
      }
    },
    components:{stepIndex},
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
      /**
       * app调用，地址需要传输token，language，plantId【编辑计划必传递】
       * */ 
      this.handleLogin(async ()=>{
         //获取智能调度中电价来源
         await this.$store.dispatch('common/getRegionMap');

          //获取智能调度中oc取电馈电电价列表
          await this.$store.dispatch('common/getPriceMapByOctopus');  
      }) 
    },
    mounted(){
      this.lastCallback()
    },
    methods:{
      //最终创建完成
      createdFinished(d){  
              // 最终创建完成,需要通知app
        console.info('最终创建完成',d)
        let currMobileSys = this.getMobileSysType();
        // if(['android','ios'].includes(currMobileSys)){
        //   if(window?.webkit?.messageHandlers?.createdFinished){
        //       window.webkit.messageHandlers.createdFinished.postMessage('plantId=' + d.plantId);
        //   }
        // }
        
        if(currMobileSys == 'android'){
          console.info('进入安卓平台')
            window.document.location = "js://createdFinished?plantId=" + d.plantId;
        }
        else if(currMobileSys == 'ios'){
          console.info('进入ios平台')
            if(window?.webkit?.messageHandlers?.createdFinished){
                window.webkit.messageHandlers.createdFinished.postMessage('plantId=' + d.plantId);
            }
        }
      },     
      lastCallback(){
        let b = this.$store.getters['common/hasGetAllData'];
        if(!b){
          window.lastCallbackTimer = setTimeout(()=>{this.lastCallback()},500)
          return;
        }

        this.$nextTick(()=>{              
          this.loading = false;
          // this.stepIndexDOMKey = (+new Date());
          this.showModule = true;
          clearTimeout(window.lastCallbackTimer)
        });
        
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
#intelligentManagementH5{
  box-sizing: border-box;
  padding: 10px;
  width: 100vw;
  min-height: 100vh;
  background: $base-page-module-color;
}
::v-deep {
  .diy-step-box-map .step-index-footer-btns{
    padding-left: 10px;
    padding-right: 10px;
    margin: 0;
  }
   div.diy-step-box-map .step-content{
    max-height: fit-content;
  }
 
}
</style>