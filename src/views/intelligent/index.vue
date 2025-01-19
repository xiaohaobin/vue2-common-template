<template>
  <div>
   
    <div :class="$isMobile() ? 'mobile-log-link' : '' ">
      <div class="flex-space-between pb-15">
        <span></span>
        <el-link :underline="false" class="fs-18">执行日志</el-link>
      </div>      
    </div>

    <div class="intelligent-no-data center-pos text-c" v-if="!hasMainListLength">
      <div class="mb-20">
        <img :src="noPlanImg" alt="add plan" style="width: 240px;height: auto;"/>
      </div>
      <div class="mb-25 intelligent-no-data-text fs-18">当前没有计划，请创建计划调度</div>
      <el-button type="primary" @click="dialogFormVisible = true" round plain class="diy-plain" >        
        <span class="fs-16 pl-10 pr-10"><em class="el-icon-plus mr-5"></em>创建计划</span>        
      </el-button>
    </div>

    <main-list @initMainList="initMainList" @handleAdd="dialogFormVisible = true" v-show="hasMainListLength" ref="mainIntelligentListDOM"></main-list>
    

    <!-- 创建计划弹层sss -->
    <el-dialog :title="'' " :visible.sync="dialogFormVisible"
                    ref="dialogFormDOM"
                    :modal="true"
                     width="50%"
                    :append-to-body="true"
                    :modal-append-to-body="true"
                    @closed="closedDialog"
                    @open="openDialog"
                    :fullscreen="$isMobile()"
                    :destroy-on-close="isCreatedFinished"
                    :close-on-click-modal="false">
                    <div slot="title" class="fs-18 text-c mt-15"><b>创建调度计划</b></div>
                    <step-index @finished="createdFinished" ref="stepIndexDOM" :key="stepIndexDOMKey"></step-index>
     
    </el-dialog>
    <!-- 创建计划弹层eee -->
  </div>
</template>

<script>
  import stepIndex from '@/views/intelligent/components/stepIndex.vue'
  import mainList from '@/views/intelligent/components/list.vue'

  export default {
    // name:"",
    data(){
      return{
        dialogFormVisible: false,
        stepIndexDOMKey:+ new Date(),
        isCreatedFinished:false,
        noPlanImg:require('@/assets/intelligent/no_plan_2.png'),
        hasMainListLength:false,
      }
    },
    components:{stepIndex,mainList},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    // computed:{},   
    watch:{},
    async created(){
      //获取智能调度中电价来源
      await this.$store.dispatch('common/getRegionMap');

      //获取智能调度中oc取电馈电电价列表
      await this.$store.dispatch('common/getPriceMapByOctopus');

      let routeParams = this.$route.params;
      console.log('app传递参数',routeParams)
      if(JSON.stringify(routeParams) == "{}"){
        
      }
     
    },
    mounted(){},
    methods:{
      closedDialog(){
        // this.$nextTick(()=>{
        //   if(this.isCreatedFinished) this.stepIndexDOMKey = (+ new Date());
        // })
      },
      //最终创建完成
      createdFinished(){        
        this.isCreatedFinished = true;
        this.dialogFormVisible = false;
        //更新主表
        this.$refs.mainIntelligentListDOM.getMainList();
      },
      openDialog(){
        this.isCreatedFinished = false
      },
      initMainList(list){
        this.hasMainListLength = list.length !== 0;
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
.intelligent-no-data-text{
  color: $Gray-14;
}
.mobile-log-link {
    background: #F4F6F8;
    padding-top: 10px;
}
</style>