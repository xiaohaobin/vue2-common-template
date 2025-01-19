<template>
  <div>
    <el-table
						:data="list"
						:header-cell-style="tableStyleConfig['header-cell-style']"
            :cell-style="tableStyleConfig['cell-style']"
            :max-height="$store.getters['table/getTableMaxHeight']"
            @sort-change="sortChange"
						@selection-change="selectionChangeEvent"
						@select="selectEvent"	
            :key="plantListDOMKey"					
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
                    prop="plantName"
                    :label="$t('JDFSYiyQ_osCvHkyZ_ldflw')"
                    width="220px"
                    >								
                    <!-- <template slot-scope="scope">
                        <a title="点击跳转电站详情"  href="javascript:void(0);" @click="toPlantDetails(scope.row)" class="base-color-link-c">{{ scope.row.plantName }}</a>                        
                    </template>	 -->
                  </el-table-column>

                  <el-table-column
                    prop="country"
                    :label="$t('country_n_ser')"
                    width="200px"
                    >			
                  </el-table-column>

                  <el-table-column
                    prop="city"
                    :label="$t('vvTGZvpR_WxbnkXWg_Hjjqy')"
                    :width="getAddressWidth()"
                    >			
                    <template slot-scope="scope">
                        <div class="w-100 text-overflow" :title="scope.row.plantAddress"> {{ scope.row.plantAddress }}</div>
                    </template>
                    <!-- text-overflow -->
                  </el-table-column>

                  <el-table-column
                    prop="creatDate"
                    sortable
                    :label="$t('data_construction_n_ser')"                    
                    width="150px"
                    >			
                  </el-table-column>

                  <el-table-column
                    prop="nominalPower"
                    :label="$t('pv_capacity') + '（kWp）'"
                    width="200px"
                    align="right"
                    >			
                    <!-- 单位为功率 -->
                    <template slot-scope="scope">
                        <span>{{ $baseUnit.diyToFixed(scope.row.nominalPower / 1000, 2) }}</span>
                    </template>	
                  </el-table-column>

                  <el-table-column
                    prop="etoday"
                    width="200px"
                    :label=" $t('SUfbZoVk_ztDjNkoB_UjdOb') + '（kWh）'"
                    align="right"
                    >			
                    <template slot-scope="scope">
                        <span>{{ $baseUnit.diyToFixed(scope.row.etoday, 2) }}</span>
                    </template>	
                  </el-table-column>

                  <el-table-column
                    prop="etotal"
                    width="200px"
                    :label=" $t('total_power_generate') + '（kWh）'"
                    align="right"
                    >			
                    <template slot-scope="scope">
                        <span>{{ $baseUnit.diyToFixed(scope.row.etotal, 2) }}</span>
                    </template>	
                  </el-table-column>

                  <!-- <el-table-column
                    prop="status"
                    label="电站状态"
                    >								
                    <template slot-scope="scope">
                        <span>{{ scope.row.status }}</span>                   
                    </template>	
                  </el-table-column> -->

                  <el-table-column
                    :width="list.length === 0 ? undefined : 150"
                    :fixed="list.length === 0 ? undefined : 'right'"
                    align="right"
                    :label="$t('DceubwKA_cRdfQWvr_OqrGS')">
                      <template slot-scope="scope">
                       <div class="flex-flex-end">
                          <el-link  @click="editHandleClick(scope.$index, scope.row)"  class="ml-10 mr-10" :title="$t('edit')" :underline="false">
                            <svg class="iconpark-icon"><use href="#bianji"></use></svg>
                          </el-link>
                          <el-link  @click="deleteHandleClick(scope.$index, scope.row)" class="ml-10 mr-10" :title="$t('delete')" :underline="false">
                            <svg class="iconpark-icon"><use href="#shanchu-dbdn1dhm"></use></svg>
                          </el-link>
                          
                          <el-popover
                            placement="bottom"
                            trigger="click">
                            <div class=" show-more-box">
                                <ul class="show-more-box-link-ui">
                                  <li  @click="customHandleClick(scope.$index, scope.row)">
                                    <el-link :underline="false">Single  link customization</el-link>
                                  </li>
                                  <li  @click="shareHandleClick(scope.$index, scope.row)">
                                    <el-link :underline="false">Share</el-link>
                                  </li>
                                </ul>
                            </div>
                            <el-link  class="ml-5 " :title="$t('YCkWstMG_LNJWftwH_YwwpX')" slot="reference" :underline="false">
                              <svg class="iconpark-icon"><use href="#gengduo-2"></use></svg>
                            </el-link>
                          </el-popover>
                       </div>
                      </template>
                  </el-table-column>
                  <div v-if="list.length === 0" slot="empty">
                    <no-data></no-data>
                  </div>
            </el-table>

            <diy-page :total="total" @handleSizeChange="handleSizeChangeFn" @handleCurrentChange="handleCurrentChangeFn" ref="diyPageDOM"></diy-page>

           
  </div>
</template>

<script>
  import diyPage from '@/components/common/diyPage'
  import {getList, doDelete, getPlantById} from '@/api/plant'
  import noData from '@/components/common/noData'
  const {
  paginationConfig,
} = require('@/config')

  export default {
    // name:"",
    data(){
      return{
        //表格配置
        tableStyleConfig:this.$store.getters['table/getTableStyleConfig'],
        list:[
          //  {
          //   "country": "Australia",
          //   "formulaCo2": "0.7",
          //   "accountName": "yasark",
          //   "city": "BURSA",
          //   "timezone": "10",
          //   "creatDate": "2014-12-10",
          //   "plantAddress": "",
          //   "formulaCoal": "0.0",
          //   "designCompany": "SDA ENERJİ",
          //   "fixedPowerPrice": "0.0",
          //   "id": "9",
          //   "lat": "-35.2059",
          //   "valleyPeriodPrice": "0.0",
          //   "plantGrade": "1",
          //   "lng": "149.0229",
          //   "locationImg": "null",
          //   "peakPeriodPrice": "0.0",
          //   "installMap": "",
          //   "plantType": "1",
          //   "nominalPower": "100000",
          //   "formulaMoney": "0.16",
          //   "formulaTree": "0.0",
          //   "plantNmi": "",
          //   "flatPeriodPrice": "0.0",
          //   "eTotal": "0",
          //   "plantImg": "img-20141223-00565.jpg",
          //   "isShare": "false",
          //   "moneyUnit": "dollar",
          //   "plantName": "KPS GRUP GES",
          //   "moneyUnitText": "$"
          // },
          
        ],
        selection:[],//被选中的列表
        total:0,
        form:{alias:''},
        queryData:{
          ...paginationConfig, 
          // ...{orderByColumn:'creatDate'}//排序字段--默认按照创建时间排序
        },//分页配置
        plantListDOMKey:+new Date(),
      }
    },
    components:{
      diyPage,
      noData
    },
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    inject: ['superParams'],//父组件提供参数
    props:{}, 
    // computed:{},   
    watch:{
      "$i18n.locale": function () {
         this.$nextTick(()=>{
            this.plantListDOMKey = +new Date();
         });
      }
    },
    created(){},
    mounted(){},
    methods:{
        getAddressWidth(){
          return window.screen.width <= 2048 ? '300px' : 'auto' 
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
        sortChange({column, prop, order}){
          this.queryData.isAsc = order === 'ascending' ? 'asc' : 'desc';
          this.queryData.orderByColumn = prop;
          this.getMainList();
        },
        toDeviceDetails(row){

        },
        toPlantDetails(row){

        },
        toDataLogDetails(row){
          // row.plantFrominfo.id
        },
        async editHandleClick(index,row){          
          let data = await getPlantById({plantId:row.plantFrominfo.plantId});
          if(!(data.code === 200 || data.code === 0)) return;
          //处理电站图，安装图
          data.data.installMap = data.data.installMapName || '';
          data.data.plantImg = data.data.plantImageName || '';
          data.data.lat = data.data.plantLat == '' ? '' : (data.data.plantLat*1);
          data.data.lng = data.data.plantLng == '' ? '' : (data.data.plantLng*1);
          data.data.moneyUnit = data.data.formulaMoneyUnit;
          data.data.nominalPower = data.data.nominalPower / 1000;//数据库返回单位W，web页面显示是kW
          this.$emit('editHandleClick',data.data)
        },
        deleteHandleClick(index,row){
          this.$baseConfirm(
            this.$t('TdNUlkkB_eCdvdBxf_cMWtp'), this.$t('NJhxZguG_OIGVFncu_zSNoH'), 
            async ()=>{
              let data = await doDelete({plantId:row.plantFrominfo.plantId});
              if(!(data.code === 200 || data.code === 0)) return;
              this.queryList({pageNum:1})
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
        editPlant(index,row){

        },
        customHandleClick(index,row){
          this.$functionNotOpenNotice();
        },
        shareHandleClick(index,row){
          this.$functionNotOpenNotice();
        },
        //读取主要列表
        async getMainList(params){
          if(params) this.queryData = {...this.queryData, ...params};
          let data = await getList(this.queryData);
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
// 处理设置固定列出现的下边框问题
.el-table__fixed, .el-table__fixed-right{
   height: 100% !important; //设置高优先，以覆盖内联样式
}

</style>