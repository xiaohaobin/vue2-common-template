<template>
  <div>
      <el-tabs v-model="tabActiveName" @tab-click="handleClick">
        <el-tab-pane :label="$t('adgMCvMg_ZuPkXIZG_EUCTt')" name="info" class="pd-10">
          <details-info :params="params"></details-info>
        </el-tab-pane>
        <el-tab-pane :label="$t('amVeHfvu_llVlidlv_ithio')" name="config" class="pd-10">
          <details-config v-if="tabActiveName === 'config' " :params="params"></details-config>
        </el-tab-pane>
        <el-tab-pane :label="$t('history_data')" name="history" class="pd-10">
          <details-history :params="params" v-if="tabActiveName === 'history' " ></details-history>
        </el-tab-pane>
        <el-tab-pane :label="$t('KNcnVUrt_tOGLQUeU_YPqAi')" name="fault" class="pd-10">
          <details-fault :params="params" v-if="tabActiveName === 'fault' " ></details-fault>
        </el-tab-pane>
      </el-tabs>
  </div>
</template>

<script>

  import detailsInfo from './info'
  import detailsConfig from './config'
  import detailsHistory from './history'
  import detailsFault from './fault'

  export default {
    // name:"",
    data(){
      return{       
        tabActiveName:'info',
        parentParam:{},//父页面传递参数
      }
    },
    components:{
      detailsInfo,
      detailsConfig,
      detailsHistory,
      detailsFault,
    },
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{
      params:{
        type:Object,
        default:function(){
          return {}
        }
      },
      tabType:{
        type: String,
        default: 'info'
      }
    }, 
    // computed:{},   
    watch:{},
    created(){
      this.tabActiveName = this.tabType;
      if(JSON.stringify(this.$route.params) == '{}'){
        let p = localStorage.getItem('device-details-param');
        if(p) this.parentParam = JSON.parse(p)        
      }else{
        this.parentParam = this.$route.params;
      } 
      // console.log('逆变器存储的参数',this.parentParam)
    },
    mounted(){
      
    },
    methods:{
      handleClick(tab,e){
        this.$emit('detailsTabClick', this.tabActiveName)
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

</style>