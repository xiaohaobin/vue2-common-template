<template>
  <div>
   
    <el-table
						:data="list"
            :header-cell-style="tableStyleConfig['header-cell-style']"
            :cell-style="tableStyleConfig['cell-style']"
            :max-height="$store.getters['table/getTableMaxHeight']"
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
                    width="200"
                    >				
                    <template slot-scope="scope">
                        <!-- <a title="点击跳转设备详情"  href="javascript:void(0);" @click="toDeviceDetails(scope.row)" class="base-color-link-c">{{ scope.row.deviceSn }}</a>                         -->
                        <el-link :title="$t('NibRyakf_hDSlQceR_PAhxP')" @click="toDataLogDetails(scope.row)" v-if="scope.row.deviceTypeName == 'datalog'">{{ scope.row.datalogSn }}</el-link>
                        <el-link :title="$t('kMSOpfSf_zyvkNiRn_ORucy')" @click="toDeviceDetails(scope.row)" v-else>{{ scope.row.deviceSn }}</el-link>
                    </template>				
                  </el-table-column>	

                  <el-table-column
                    prop="alias"
                    :label="$t('xwQKwTXh_KcDTSpdj_QkRDE')"
                    width="210"
                    >		
                  </el-table-column>

                  <el-table-column
                    prop="plantName"
                    :label="$t('uJHuTWuS_lPelGPmk_jvuuQ')"
                    width="190"
                    >								
                    <!-- <template slot-scope="scope">
                        <a title="点击跳转电站详情"  href="javascript:void(0);" @click="toPlantDetails(scope.row)" class="base-color-link-c">{{ scope.row.plantName }}</a>                        
                    </template>	 -->
                  </el-table-column>

                  <el-table-column
                    prop="status"
                    :label="$t('connection_status_n_ser')"
                    width="150"
                    >								
                    <template slot-scope="scope">                      
                      <status-dom :deviceStatus="scope.row.status" :showDots="true"></status-dom>                                        
                    </template>	
                  </el-table-column>

                  <el-table-column
                    prop="deviceType"
                    :label="$t('device_type')"
                    width="150"
                    >								
                    <template slot-scope="scope">
                        <span>{{ scope.row.deviceTypeName }}</span>                   
                    </template>	
                  </el-table-column>

                  <el-table-column
                    prop="deviceModel"
                    :label="$t('device_model')"
                    width="250"
                    >							                   
                  </el-table-column>

                  <!-- 非采集器情况下才有这个列 -->
                  <el-table-column
                    :label="$t('vzuRVkQl_EzxqBNAW_alUPm')"
                    v-if="deviceBigType != 'datalog'"
                    width="210"
                    >				
                    <template slot-scope="scope">
                        <el-link :title="$t('NibRyakf_hDSlQceR_PAhxP')" @click="toDataLogDetails(scope.row)" >{{ scope.row.datalogSn }}</el-link>
                    </template>				
                  </el-table-column>	

                  <!-- 根据当前查询的设备类型大类，渲染对应特有字段 sss-->
                 
                    <el-table-column
                      v-for="(item,index) in currDeviceUniqueParamVar"
                      :key="index"
                      :prop="item.field"
                      :label="getLabelByI18n(item)"
                      :width="$isChinese ? 180 : 300"
                      :align="item.align"
                      >							   
                      <template slot-scope="scope">
                        <span>{{ scope.row.additionalParams ? scope.row.additionalParams[item.field] : '' }}</span>  
                      </template>				                
                    </el-table-column>
                  
                  <!-- 根据当前查询的设备类型大类，渲染对应特有字段 eee-->

                  <el-table-column
                    :width="list.length === 0 ? undefined : 120"
                    :fixed="list.length === 0 ? undefined : 'right'"
                    align="right"
                    header-align="right"
                    :label="$t('DceubwKA_cRdfQWvr_OqrGS')">
                      <template slot-scope="scope">    
                        <div class="flex-flex-end">
                          <el-link  @click="editHandleClick(scope.$index, scope.row)"  class="ml-10 mr-10" :title="$t('edit')" :underline="false">
                            <svg class="iconpark-icon"><use href="#bianji"></use></svg>
                          </el-link>
                          <el-link  @click="deleteHandleClick(scope.$index, scope.row)" class="ml-10 " :title="$t('delete')" :underline="false">
                            <svg class="iconpark-icon"><use href="#shanchu-dbdn1dhm"></use></svg>
                          </el-link>
                        </div>                   
                        
                      </template>
                  </el-table-column>
                  <div v-if="list.length === 0" slot="empty">
                    <no-data></no-data>
                  </div>
            </el-table>

            <div class="flex-space-between">
              <device-total-card :isCard="false" :deviceBigType="parentDeviceBigType" style="line-height: 45px;"></device-total-card>
              <diy-page :total="total" @handleSizeChange="handleSizeChangeFn" @handleCurrentChange="handleCurrentChangeFn" ref="diyPageDOM"></diy-page>
            </div>
            

            <el-dialog :title="$t('NwArsIxP_SDEecnQb_PjQtD')" :visible.sync="dialogFormVisible"
                            :modal="true"
                            :append-to-body="true"
                            :modal-append-to-body="true"
                            :close-on-click-modal="false">
              <el-form :model="form">
                <el-form-item :label="$t('xwQKwTXh_KcDTSpdj_QkRDE')" :label-width="'auto'">
                  <el-input v-model="form.alias" autocomplete="off"></el-input>
                </el-form-item>
               
              </el-form>
              <div slot="footer" class="dialog-footer">
                <el-button @click="dialogFormVisible = false">{{ $t('cancel') }}</el-button>
                <el-button type="primary" @click="resetAlias">{{ $t('determine_n_ser') }}</el-button>
              </div>
            </el-dialog>
  </div>
</template>

<script>
  import diyPage from '@/components/common/diyPage'
  import statusDom from '@/components/common/statusDom'
  import noData from '@/components/common/noData'
  import {getList, doEdit, doDelete} from '@/api/device'
 
  import { deviceAndPlantMixins  } from '@/views/plantManagement/minxins/device-and-plant-mixins'
  import deviceTotalCard from '@/views/plantManagement/components/deviceTotalCard'
  import { deviceDetailsInverterMixins } from '@/views/plantManagement/minxins/device-details-inverter-mixins'
  
  const {
  paginationConfig,
} = require('@/config')


  export default {
    // name:"",
    mixins:[deviceAndPlantMixins,deviceDetailsInverterMixins],
    data(){
      return{
        //表格配置
        tableStyleConfig:this.$store.getters['table/getTableStyleConfig'],
        list:[
          // {
          //   "deviceSn": "59Z5634030",
          //   "alias": "59Z5634030",
          //   "plantName": "工商业电站",
          //   "plantId": 0,
          //   "status": 0,
          //   "deviceType": 0,
          //   "deviceTypeName": "inv",
          //   "deviceModel": "TS-SN5KTL-S2",
          //   "datalogSn": "KXB27356CC"
          // }    
        ],
        selection:[],//被选中的列表
        total:0,
        dialogFormVisible:false,
        form:{alias:''},
        queryData:{
          ...paginationConfig, 
          // ...{orderByColumn:'creatDate'}//排序字段--默认按照创建时间排序
        },//分页配置
        currItem:{},//当前项
        deviceTypeList: this.$store.getters['common/getDeviceTypeList'],
        parentDeviceBigType:this.deviceBigType,
        currDeviceUniqueParamVar:[],
      }
    },
    components:{
      diyPage,
      statusDom,
      deviceTotalCard,
      noData,
    },
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{
      deviceBigType:{
        type:[String,Number],
        default:''
      }
    }, 
    // computed:{},   
    watch:{
      deviceBigType(n,o){
        this.$nextTick(()=>{
          this.parentDeviceBigType = n;
          this.currDeviceUniqueParamVar = this.getUniqueParamVar(n);
        })
      },
      
    },
    created(){
    },
    mounted(){
      this.updateSomeParam()
    },
    methods:{        
        updateSomeParam(){
          if(this.deviceBigType == ''){
            window.updateSomeParamTimer = setTimeout(()=>{
              this.updateSomeParam()
            },200)
            return;
          }
          this.$nextTick(()=>{
            this.currDeviceUniqueParamVar = this.getUniqueParamVar(this.deviceBigType);
            clearTimeout( window.updateSomeParamTimer)
          })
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
        async toDeviceDetails(row){
          if(!row.deviceType && !row.deviceTypeName) return;
          if(!row.deviceSn) return;
          console.log(this.deviceTypeList,"deviceTypeList")
          let devices = this.deviceTypeList.filter((item)=>{
            return item.deviceTypeName === row.deviceTypeName
          });
          if(devices.length){
            let detailsPageRouterPath = devices[0].detailsPageRouterPath;

            let data = {...row, ...{detailsPageRouterPath , mainId:row.deviceSn}};
            if(data.type == 'bdcbat' || data.deviceTypeName.toLocaleLowerCase() == 'bdcbat') data.flag = '56';//后端要求电池列表flag设置56【20241213改】
             //设置存储DTC
            await this.toSetDtcStorage(data);         
            
          //事件总线进行存储
            this.$baseEventBus.$emit('deviceDetailsParam',data);

            this.$router.push(
              { 
                name: 'DeviceDetails',
                params:data 
              }
              // {path:"/"}//指定跳转到某个嵌套子页面
            );
          }

        },
        //设置当前电站
        setCurrPlant(row,c){
          let list = this.$store.getters['common/getPlantList'];
          if(list.length === 0){
            setTimeout(()=>{
              this.setCurrPlant(row,c)
            },250)
            return false;
          }
          let currPlant = list.filter((item)=>{
            return row.plantId == item.id
          });
          
          this.$store.dispatch('common/setCurrPlant', currPlant[0]).then(()=>{
            c && c()
          })
        },
        toPlantDetails(row){

        },
        toDataLogDetails(row){
          let data = {...row, ...{detailsPageRouterPath:'datalogDetails', mainId:row.datalogSn}} ;
         //事件总线进行存储
          this.$baseEventBus.$emit('deviceDetailsParam',data);
          this.$router.push(
            { 
              name: 'DeviceDetails',
              params:data
            }
            // {path:"/"}//指定跳转到某个嵌套子页面
          );
        },
        editHandleClick(index,row){
            this.currItem = row;
            this.form.alias = row.alias;
            this.dialogFormVisible = true
        },
        deleteHandleClick(index,row){
          this.$baseConfirm(
            this.$t('TdNUlkkB_eCdvdBxf_cMWtp'), this.$t('NJhxZguG_OIGVFncu_zSNoH'), 
            ()=>{
                this.delDevice(row)
            }, 
            ()=>{
              
            }
          )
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
        async delDevice(row){
          let {deviceSn, deviceTypeName, alias,deviceType} = row
          let params = {deviceSn, deviceTypeName,alias, deviceType}
          await doDelete(params);
          await this.getMainList();
        },
        async resetAlias(){
          let {deviceSn, deviceTypeName, deviceType} = this.currItem
          let params = {deviceSn, deviceTypeName,alias: this.form.alias, deviceType}
          await doEdit(params);
          this.dialogFormVisible = false;
          await this.getMainList();
        },
        //读取主要列表
        async getMainList(params){
          if(params) this.queryData = {...this.queryData, ...params};
          let data = await getList(this.queryData);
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