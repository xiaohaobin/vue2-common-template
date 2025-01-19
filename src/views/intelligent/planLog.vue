<template>
  <div>
    <el-breadcrumb separator-class="el-icon-arrow-right" class="mb-15">
      <el-breadcrumb-item :to="{ path: '/intelligentManagement/intelligentIndex' }">智能</el-breadcrumb-item>
      <el-breadcrumb-item>日志</el-breadcrumb-item>
      <!-- <el-breadcrumb-item v-if="pageType && pageType != ''">{{ pageType }}</el-breadcrumb-item> -->
       
    </el-breadcrumb>

    <el-table
						:data="list"
						stripe
						:header-cell-style="tableStyleConfig['header-cell-style']"
            :cell-style="tableStyleConfig['cell-style']"
						:empty-text="$t('no_data')"
						@selection-change="selectionChangeEvent"
						@select="selectEvent"						
						style="width: 100%">

                <!-- <el-table-column
                      type="selection"
                      width="55">
                  </el-table-column> -->

                  <el-table-column
                    :label="$t('number_n_ser')"
                    width="85"
                    type="index">
                  </el-table-column>                 

                  <el-table-column
                    :label="$t('device_serial_number')"
                    prop="deviceSn"
                    >				
                    <!-- <template slot-scope="scope">
                        <a title="点击跳转设备详情"  href="javascript:void(0);" @click="toDeviceDetails(scope.row)" class="base-color-link-c">{{ scope.row.deviceSn }}</a>                        
                    </template>				 -->
                  </el-table-column>	

                  <el-table-column
                    prop="alias"
                    :label="$t('xwQKwTXh_KcDTSpdj_QkRDE')"
                    width="180px"
                    >								                  
                  </el-table-column>

                  <el-table-column
                    prop="plantName"
                    :label="$t('JDFSYiyQ_osCvHkyZ_ldflw')"
                    width="180px"
                    >								                  
                  </el-table-column>

                  <el-table-column
                    prop="date"
                    :label="$('IpCgHtfQ_rFyuEbWw_yrcri')"
                    width="180px"
                    >								                  
                  </el-table-column>

                  <el-table-column
                    label="任务动作"
                    width="300px"
                    >								
                    <template slot-scope="scope">
                        <span>{{ getTxtByTaskAndActionList(scope.row.taskAndAction) }}</span>                      
                    </template>				                  
                  </el-table-column>

                  <el-table-column
                    label="执行结果"
                    >								 
                    <template slot-scope="scope">
                        <span><el-tag :type="scope.row.executionResult == 1 ? 'success':'danger'">{{ getTxtByExecutionResultList(scope.row.executionResult) }}</el-tag></span>                      
                    </template>	                 
                  </el-table-column>

                  <el-table-column
                    width='180'
                    align="right"
                    header-align="right"
                    :label="$t('DceubwKA_cRdfQWvr_OqrGS')">
                      <template slot-scope="scope">    
                        <div class="flex-flex-end">
                          <el-link  @click="editHandleClick(scope.$index, scope.row)"  class="ml-5 mr-5" :title="$t('edit')" :underline="false">
                            <svg class="iconpark-icon"><use href="#bianji"></use></svg>
                          </el-link>
                         
                        </div>                   
                        
                      </template>
                  </el-table-column>

                </el-table>              
    <diy-page :total="total" @handleSizeChange="handleSizeChangeFn" @handleCurrentChange="handleCurrentChangeFn" ref="diyPageDOM" ></diy-page>
 
    <!-- 创建计划弹层sss -->
    <el-dialog :title="'' " :visible.sync="dialogFormVisible"
                    ref="dialogFormDOM"
                    :modal="true"
                     width="50%"
                    :append-to-body="true"
                    :modal-append-to-body="true"
                    @closed="closedDialog"
                    @open="openDialog"
                    :destroy-on-close="isCreatedFinished"
                    :close-on-click-modal="false">
                    <div slot="title" class="fs-18 text-c mt-15"><b>修改调度计划</b></div>
                    <step-index @finished="createdFinished" ref="stepIndexDOM" :key="stepIndexDOMKey"></step-index>
     
    </el-dialog>
    <!-- 创建计划弹层eee -->
  </div>
</template>

<script>
  import stepIndex from '@/views/intelligent/components/stepIndex.vue'
  import diyPage from '@/components/common/diyPage'
  const {
    paginationConfig,
  } = require('@/config')

  export default {
    // name:"",
    data(){
      return{
        list:[
          {id:1,deviceSn:'112312asdsa',alias:'1--112312asdsa',plantName:'xxx1', date:'2024-12-12',taskAndAction:[1], executionResult:1},
          {id:2,deviceSn:'112312asdsa',alias:'1--112312asdsa',plantName:'xxx1', date:'2024-12-12',taskAndAction:[7,'00:30 ~ 01:30'], executionResult:2},
        ],        
        executionResultList:[
          {id:1,name:'执行成功'},
          {id:2,name:'执行失败（设备离线）'},
          {id:3,name:'执行失败（设备未响应）'},
        ],
        total:0,//总条数
        queryData:{
          ...paginationConfig, 
          // ...{orderByColumn:'creatDate'}//排序字段--默认按照创建时间排序
        },//分页配置
        //表格配置
        tableStyleConfig:this.$store.getters['table/getTableStyleConfig'],
        selection:[],//被选中的列表
        currItem:{},//当前项
        dialogFormVisible: false,
        stepIndexDOMKey:+ new Date(),
        isCreatedFinished:false,
      }
    },
    components:{diyPage,stepIndex},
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
      this.$functionNotOpenNotice();
      this.$router.go(-1)
    },
    mounted(){},
    methods:{
      getTxtByTaskAndActionList(taskAndAction){
        let code = taskAndAction[0];
        let time = taskAndAction[1] || '';
        let taskAndActionList = [
          {id:1,name:'自动防逆流-下发防逆流使能'},
          {id:2,name:'自动防逆流-下发防逆流禁止。'},
          {id:3,name:'防逆流-下发防逆流禁止。'},
          {id:4,name:'防逆流-下发防逆流使能'},
          {id:5,name:`自动模式-下发${time}的计划`},
          {id:6,name:'自动模式-停止计划。'},
          {id:7,name:`手动模式-下发${time}的计划`},
          {id:8,name:'手动模式-停止计划。'},
        ];
        let listItem = taskAndActionList.filter((item)=>{
          if(item.id == code) return item
        });
        return listItem[0].name
      },
      getTxtByExecutionResultList(executionResult){
        let listItem = this.executionResultList.filter((item)=>{
          if(item.id == executionResult) return item
        });
        return listItem[0].name
      },
      handleSizeChangeFn(val){
        console.log(`当前页数目: ${val}`);
        this.queryData.pageSize = val;
        this.getMainList();
      },
      handleCurrentChangeFn(val){
        console.log(`当前页: ${val}`);
        this.queryData.pageNum = val;
        this.getMainList();
      },
      getMainList(){

      },
      //当选择项发生变化时会触发该事件
      selectionChangeEvent(s,r){
          console.info(s,r,"当选择项发生变化时会触发该事件")
          this.selection = s;
      },
      //当用户手动勾选数据行的 Checkbox 时触发的事件
      selectEvent(s,r){

      },
      //读取已选数据id
      getIds(){
          let ids = [];
          this.selection.forEach((item)=>{
              ids.push(item.id)
          });
          return ids;
      },
      editHandleClick(index,row){
          this.currItem = row;
          this.dialogFormVisible = true
      },
      closedDialog(){
        // this.$nextTick(()=>{
        //   if(this.isCreatedFinished) this.stepIndexDOMKey = (+ new Date());
        // })
      },
      //最终创建完成
      createdFinished(){        
        this.isCreatedFinished = true;
        this.dialogFormVisible = false;
        
      },
      openDialog(){
        this.isCreatedFinished = false
      },
     
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss">
</style>