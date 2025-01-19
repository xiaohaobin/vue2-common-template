<template>
  <div class="base-box-style border base-box-style-max-height">
      <div class="flex-flex-end pl-20 pr-20 mt-20">
        <el-form ref="queryForm" :model="queryFormData" size="small" label-width="auto" :inline="true">
            <el-form-item label="" >
               <el-date-picker type="date" v-model="queryFormData.realTime"  format="yyyy-MM-dd"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" :clearable="false" :editable="false"
               value-format="yyyy-MM-dd" :picker-options="dialogPickerOptions" @change="dateChange" ></el-date-picker>
            </el-form-item>
           
            <el-form-item size="small">
                <el-button type="primary" @click="searchTable" icon="el-icon-search" plain>{{ $t('qqNaCffS_mVisoYXM_YDMPf') }}</el-button>
                <!-- <el-button type="primary" @click="exportTable" icon="el-icon-download" >导出</el-button> -->
            </el-form-item>
        </el-form>

      </div>

      <div class="pl-20 pr-20 mb-20">
        <el-table
                :data="tableData"
                stripe
                :header-cell-style="tableStyleConfig['header-cell-style']"
                :cell-style="tableStyleConfig['cell-style']"
                style="width: 100%">                 
                  <el-table-column
                  :label="$t('number_n_ser')"
                    width="85"
                    type="index">
                  </el-table-column> 

                  <el-table-column
                    prop="deviceSn"
                    min-width="195"
                    :label="$t('device_serial_number')">								
                  </el-table-column>

                  <el-table-column
                    prop="deviceAlias"
                    :label="$t('xwQKwTXh_KcDTSpdj_QkRDE')">								
                  </el-table-column>

                  <el-table-column
                    prop="time"
                    :label="$t('IpCgHtfQ_rFyuEbWw_yrcri')">								
                  </el-table-column>

                  <el-table-column
                    prop="eventId"
                    min-width="145"
                    :label="$t('myVUOdmE_EftdQTou_XWoZL')">								
                  </el-table-column>

                  <el-table-column
                    :label="$t('npAaDJdg_KiEYhLnj_xWDIS')"
                    width='250'
                    >
                    <template slot-scope="scope">
                      <span class="w-100 inline-block one-overflow" :title=" scope.row.eventName ">{{ scope.row.eventName }}</span>
                      </template>
                  </el-table-column>

                  <el-table-column
                    :label="$t('orQXFrlC_udNkBbfn_hLpjb')"
                    width='250'
                    >
                    <template slot-scope="scope">
                      <span class="w-100 inline-block one-overflow" :title=" scope.row.eventSolution ">{{ scope.row.eventSolution }}</span>
                      </template>
                  </el-table-column>
                  
              </el-table>
              <diy-page :total="total" @handleSizeChange="handleSizeChangeFn" @handleCurrentChange="handleCurrentChangeFn" ref="diyPageDOM"></diy-page>

      </div>

  </div>
</template>

<script>
import diyPage from '@/components/common/diyPage'
import {getEventLog} from '@/api/device'
const {
  paginationConfig,
} = require('@/config')

  export default {
    // name:"",
    data(){
      return{
        queryFormData:{
          realTime:this.$baseUnit.getOnTime('y-m-d'),
        },       
        dialogPickerOptions:{
          disabledDate: (time) => {
            return time.getTime() > Date.now()
          },
          // onPick: ({ maxDate, minDate }) => {
          //     if (minDate && this.pickerMinDate) {
          //         this.pickerMinDate = null;
          //     } else if (minDate) {
          //         this.pickerMinDate = minDate.getTime();
          //     }
          // },
          // disabledDate: (time) => {
          //     if (this.pickerMinDate) {
          //         const day1 =  6 * 24 * 3600 * 1000;//7天内
          //         let maxTime = this.pickerMinDate + day1;
          //         let minTime = this.pickerMinDate - day1;
          //         return time.getTime() > maxTime || time.getTime()<minTime || time.getTime() > Date.now()
          //     } else {
          //         return time.getTime() > Date.now()
          //     }
          // },
        },  
        //表格配置
        tableStyleConfig:this.$store.getters['table/getTableStyleConfig'],
        tableData:[
          // {id:1,sn:"s123456", alias:"dsd1332",date:"2024-12-12", eventCode:'123',faultDescription:"sdsdsdsdsdsdsdsdsdsdsd",solve:"sdsssssssssssssssssss1212"}
        ],        
        total:0,
        queryData:{
          ...paginationConfig, 
          // ...{orderByColumn:'creatDate'}//排序字段--默认按照创建时间排序
        },//分页配置
        deviceInfo: this.$store.getters['deviceDetails/getDeviceInfo'],
      }
    },
    components:{diyPage},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    // computed:{},   
    watch:{},
    created(){},
    mounted(){
      this.searchTable()
    },
    methods:{
      searchTable(){
        let q = {pageNum:1}
        this.queryList({...this.queryData, ...q})
      },
      exportTable(){},
      dateChange(){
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
       //读取主要列表
      async getMainList(params){
        if(params) this.queryData = {...this.queryData, ...params};
        this.queryData.deviceType = this.deviceInfo.deviceTypeName;
        this.queryData.serialNum = this.deviceInfo.mainId;
        this.queryData.startTime = '';
        this.queryData.endTime = '';
        if(this.queryFormData.realTime && this.queryFormData.realTime != ''){
          let StartAndEndDate = this.$baseUnit.getStartAndEndDate(this.queryFormData.realTime);
          this.queryData.startTime = StartAndEndDate.startTime;
          this.queryData.endTime = StartAndEndDate.endTime;
        }

        let data = await getEventLog(this.queryData);
        if(!(data.code === 200 || data.code === 0)) return;
        //重新渲染主表
        this.renderMainList(data.data);
      },
      //根据参数差主表数据
      queryList(params){
        //外部传参（分页参数），重置组件分页配置
        if(params.pageSize) this.$refs.diyPageDOM.pageSize = params.pageSize;
        if(params.pageNum) this.$refs.diyPageDOM.mainCurrentPage = params.pageNum;
        this.getMainList(params)
      },
      //重新渲染主表
      renderMainList(data){
        this.total = data.total
        this.list = data.records;
      }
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