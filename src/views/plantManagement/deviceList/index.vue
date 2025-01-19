<template>
  <div class=" device-module-box base-box-style">   
    <div class="mt-15 ml-15 mr-15">
      <el-tabs v-model="queryFormData.deviceType" @tab-click="deviceTypeTabClick" :key="deviceTypeTabListKey">
        <template v-for="(item,index) in deviceTypeTabList">
          <el-tab-pane :label="item.langKey ? $t(item.langKey) : item.label" :name="item.type" 
          :key="index" v-if="item.show"></el-tab-pane>
        </template>
        
      </el-tabs>
    </div>

    <div class=" list-top-tool-module">
      <el-form ref="queryForm" :model="queryFormData"  size="middle" label-width="auto" :inline="true" class="search-form" :label-position="'left'">
            <div class="flex-flex-end">
              <div class="flex-wrap">
                <el-form-item :label="$t('JDFSYiyQ_osCvHkyZ_ldflw')" >
                  <plant-select v-model="queryFormData.plantId" @change="searchTable"></plant-select>
                </el-form-item>              

                <el-form-item :label="$t('device_status')" >
                    <el-select v-model="queryFormData.status" :placeholder="$t('RVoKeXjh_NXiKoFTx_VXPmc')" :style="{width: '100%'}" @change="searchTable">
                        <el-option :label="$t('all_status')" :value="undefined"></el-option>
                        <el-option v-for="(item, index) in statusOptions" :key="index" :label="item.txt" :value="item.status"
                                  :disabled="item.disabled"></el-option>
                    </el-select>
                </el-form-item>
                <el-form-item :label="$t('device_alias')">
                  <el-input v-model="queryFormData.alias" :placeholder="$t('device_alias')"></el-input>
                </el-form-item>
                <el-form-item :label="$t('device_serial_number')">
                  <el-input v-model="queryFormData.deviceSn" :placeholder="$t('device_serial_number')"></el-input>
                </el-form-item>
              </div>
              
            
              <el-form-item class="device-list-query-form-last-item">
                  <el-button type="primary" @click="searchTable" icon="el-icon-search" plain>{{ $t('qqNaCffS_mVisoYXM_YDMPf') }}</el-button>
              </el-form-item>
            </div>
            
            
        </el-form>

    </div>

    <!-- <el-divider style="margin-bottom: 10px;"></el-divider> -->

    <!-- 统计卡片sss -->
    <!-- <device-total-card></device-total-card> -->

    <div class=" mt-10 mb-10 pl-15 pr-15 pb-15" v-if="queryFormData.deviceType != ''">
      <device-list ref="deviceListDOM" :deviceBigType="queryFormData.deviceType" ></device-list>
    </div>
    
  </div>
</template>

<script>
  
  import deviceList from '@/views/plantManagement/components/deviceList'
  // import deviceTotalCard from '@/views/plantManagement/components/deviceTotalCard'
  import plantSelect from '@/views/plantManagement/components/plantSelect'
  import { deviceAndPlantMixins  } from '@/views/plantManagement/minxins/device-and-plant-mixins'

  import {getDeivceNumber} from '@/api/device'

  export default {
    mixins:[deviceAndPlantMixins],
    components:{
      deviceList,
      plantSelect,
      // deviceTotalCard
    },
    data(){
      return{              
        queryFormData:{
          status:undefined,
          deviceType: '',
          deviceSn:'',
          plantId:'',
          alias:'',
        },
        rules:{

        },        
        snOptions:[
            {"label":"123456","value":'123456'},
            {"label":"s123456","value":'s123456'},
        ],
        snAutocompleteKey: +new Date(),
        deviceTypeList: this.$store.getters['common/getDeviceTypeList'],
        disabledDeviceTypeList:['datalog','chargingPile','env','gro_boost'],        
        serverBackDevices:[],//服务器返回的设备标识列表
        deviceTypeTabListKey:+new Date(),
      }
    },
    computed:{
      statusOptions(){
        return this.$store.getters['common/getDeviceStatusList']
      },      
     
    },   
    methods:{      
      searchTable(){
        // console.log(this.queryFormData,"cccc")
        let q = {pageNum:1}
        this.$refs.deviceListDOM.queryList({...this.queryFormData, ...q})
      },
     
      // 设备大类tab切换查询
      deviceTypeTabClick(tab, event){
        // console.log(tab, event);
        this.setCurrActive(this.queryFormData.deviceType);
        this.searchTable();
      },
      async getDeivceNumber(){
        try {
          let res = await getDeivceNumber();
          if(res.code === 200){
            this.serverBackDevices = Object.keys(res.data);
            console.log('serverBackDevices',this.serverBackDevices)
          }
          // 当前版本key值有 tlx(逆变器)、mix(储能机)、bdcbat(电池)、ammeter(电表)
          // res.data {tlx:32, mix:12,}
          // this.serverBackDevices = ['inv','mix','bdcbat'];//服务器返回的设备标识列表
        } catch (error) {
          console.log("getDeivceNumber接口调用失败：",error)
        }
      }
      
    },
     created(){      
      this.getDeivceNumber().then(()=>{
        // 根据后台数据初始化返回该电站下拥有的设备类型表，匹配设置tab
       this.resetTabListItemShowByParam(this.serverBackDevices);
       this.queryFormData.deviceType = this.getCurrFirstActive().type;
       console.log(this.queryFormData.deviceType,"this.queryFormData.deviceType")
        this.$nextTick(()=>{
          this.searchTable();
        })
      })
       
    },
    mounted(){
       
      
    },
    watch:{
      snOptions(n,o){
          this.$nextTick(() => {
              this.snAutocompleteKey = +new Date();
          })
      },
      "$i18n.locale": function () {
           //初始化国际化data中静态变量
          //  this.cardListBoxKey = +new Date();
          this.deviceTypeTabListKey = +new Date();
      },
    },
    provide(){//提供给子组件的参数
        return {
            superParams:this
        }
    },
 }
</script>

<style lang="scss" scoped>
body .base-box-style.device-module-box {
    padding: 0px;
    .list-top-tool-module{
      padding: 15px;
      border-bottom:1px solid $Gray-4;
    }
}
.device-list-query-form-first-item{margin-left:-14px;}
.device-list-query-form-last-item{margin-right: 0;}
</style>