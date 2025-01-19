<template>
  <div :loading="loading" style="width: 100vw;height: 100vh;">
   
  </div>
</template>

<script>

  import {appUserMinxins} from '@/utils/appUserMinxins'
  /**
   * 智能调度计划详情H5页面
   * app调用，地址需要传输token，language，plantId
   * @param {String} token 用户登录token
   * @param {String} language 语言标识 参考本系统标识
   * @param {String} plantId 电站id
   * */ 

  export default {
    name:"IntelligentDetailsH5",
    mixins:[appUserMinxins],
    data(){
      return {
        loading:false,
      }
    },
    // components:{},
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
       * app调用，地址需要传输token，language，plantId
       * */ 
      this.handleLogin(()=>{
        this.lastCallback()
      }) 
    },
    mounted(){
      
    },
    methods:{
      lastCallback(){
        let b = this.$store.getters['common/hasGetPlantListData'];
        if(!b){
          window.lastCallbackTimer = setTimeout(()=>{this.lastCallback()},500)
          return;
        }

        this.$nextTick(()=>{    
          this.handleShowMore(this.params)          
          this.loading = false;         
          clearTimeout(window.lastCallbackTimer)
        });
        
      },
      handleShowMore(item){
        // this.$emit('handleShowMore',item);
        sessionStorage.setItem("intelligent-more-params", JSON.stringify(item));
        this.$router.push(
          { 
            name: 'PlanDetailsH5',
            params:item 
          }
        );
        
      },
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