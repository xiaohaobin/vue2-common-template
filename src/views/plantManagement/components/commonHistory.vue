<template>
  <div class="base-box-style border base-box-style-max-height">
      <div class="flex-flex-end pl-20 pr-20 mt-20">
        <el-form ref="queryForm" :model="queryFormData" size="small" label-width="auto" :inline="true">
            <el-form-item label="" >
              <el-date-picker type="date" v-model="queryFormData.realTime"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" :picker-options="dialogPickerOptions" @change="dateChange"></el-date-picker>              
            </el-form-item>
           
            <el-form-item size="small">
                <el-button type="primary" @click="searchTable" icon="el-icon-search" plain>{{ $t('qqNaCffS_mVisoYXM_YDMPf') }}</el-button>
                <el-button type="primary" @click="exportTable" icon="el-icon-download" >{{ $t('bslRISfZ_tFrPBklt_QXZUh') }}</el-button>
            </el-form-item>
        </el-form>

      </div>

      <div class="pl-20 pr-20 mb-20" v-if="showData">
        <el-table
                :data="tableData"
                stripe
                border
                :header-cell-style="tableStyleConfig['header-cell-style']"
                :cell-style="tableStyleConfig['cell-style']"
                style="width: 100%">                 
                  <el-table-column
                  :label="$t('number_n_ser')"
                    width="85"
                    type="index">
                  </el-table-column> 

                  <el-table-column
                    prop="label"
                    label="组串"
                    width="200px"
                    >								
                  </el-table-column>
                  
                    <el-table-column v-for="(item,i) in PVHeadList" :key="i"                   
                      :prop="item.field"
                      :label="item.label"
                      >								
                    </el-table-column>
                  
              </el-table>
              <diy-page :total="total" @handleSizeChange="handleSizeChangeFn" @handleCurrentChange="handleCurrentChangeFn"></diy-page>
      </div>      
      <no-data v-else></no-data>

  </div>
</template>

<script>
import diyPage from '@/components/common/diyPage'
import noData from '@/components/common/noData.vue'

  export default {
    // name:"",
    data(){
      return{
        queryFormData:{
          realTime:"",
        },       
        dialogPickerOptions:{
          disabledDate: (time) => {
            return time.getTime() > Date.now()
          },
        },  
        //表格配置
        tableStyleConfig:this.$store.getters['table/getTableStyleConfig'],
        tableData:[
          {label: this.$t('rOkLAXYc_enpbWdVj_tKIdF'), pv1:10, pv2:20, pv3: 0, pv4:205},
          {label: this.$t('auLNrOST_oNvCctpz_dscuB'), pv1:10, pv2:20, pv3: 0, pv4:205},
        ],
        PVHeadList:[//对应表格pv数量和字段
          {field:'pv1', label:"PV1"},
          {field:'pv2', label:"PV2"},
          {field:'pv3', label:"PV3"},
          {field:'pv4', label:"PV4"},
        ],
        total:50,
        showData:false,
      }
    },
    components:{diyPage,noData},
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
    mounted(){},
    methods:{
      searchTable(){
        this.$functionNotOpenNotice();
      },
      exportTable(){
        this.$functionNotOpenNotice();
      },
      dateChange(){

      },
      handleSizeChangeFn(val){
        console.log(`当前页数目: ${val}`, this.$store.getters['common/getDeviceStatusList']);
        
      },
      handleCurrentChangeFn(val){
        console.log(`当前页: ${val}`);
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