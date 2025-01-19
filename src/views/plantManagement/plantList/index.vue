<template>
  <div class=" device-module-box base-box-style mb-10">   
    <div class="list-top-tool-module">
      <el-form ref="queryForm" :model="queryFormData"  size="middle" label-width="auto" :inline="true" class="search-form">
           <div class="flex-space-between w-100">
              <div>
                <el-form-item >
                    <el-button type="primary" @click="addPlant" icon="el-icon-plus" >{{ $t('add_plant') }}</el-button>
                </el-form-item>
              </div>
              <div>
               
                <el-form-item :label="$t('uJHuTWuS_lPelGPmk_jvuuQ')">
                    <el-input :placeholder="$t('plant_name')"  v-model="queryFormData.plantName" ></el-input> 
                </el-form-item>
              
                <el-form-item class="plant-list-query-form-last-item">
                    <el-button type="primary" @click="searchTable" icon="el-icon-search" plain>{{ $t('qqNaCffS_mVisoYXM_YDMPf') }}</el-button>
                </el-form-item>
              </div>
           </div>
            
        </el-form>

    </div>

    <!-- <el-divider style="margin-bottom: 10px;"></el-divider> -->

    <el-row  class="pl-15 pr-15 mt-10 mb-10" :gutter="14">
        <el-col :xs="24" :sm="8" :md="8" :lg="8" v-for="(item,index) in cardList" :key="index" >
          <div class="w-100 pt-10 pb-10" style="box-sizing: border-box;" :class="index === 0 ? '' : 'pl-10' ">
            <div class="card-list-item" >
              <div class="flex-flex-start card-list-item-head">
                <img :src="item.img" :alt="computedCardList[index]" :style="item.imgStyle">
                <div class="card-list-item-head-text-box"><b class="fs-16 ml-15">{{ computedCardList[index] }}</b></div>
              </div>

              <div class="flex-center card-list-item-content pb-20 pt-10">
                <b class="fs-30 mt-5">
                  <count-to :startVal="0" :endVal="item.value" v-if="item.value >= 0" :decimals="2"></count-to>
                </b>
                <span class="fs-16 ml-5 mt-10 card-list-item-content-unit">{{ item.unit }}</span>
              </div>

            </div>
          </div>
            
            
        </el-col>
    </el-row>

    <div class="pl-15 pr-15 pb-15 mt-10 mb-10">
      <plant-list @editHandleClick="editHandleClickFn" ref="plantListDOM"></plant-list>
    </div>

    

    <!-- 添加编辑电站弹层sss -->
    <el-dialog :title="currPlantInfo.id ? $t('dSgGFdNZ_drCtfFTD_YOHTT') : $t('add_plant') " :visible.sync="dialogFormVisible"
                    :modal="true"
                     width="95%"
                    :append-to-body="true"
                    :modal-append-to-body="true"
                    @close="resetAddOrEditPlantForm"
                    @open="openFn"
                    :top="'5vh'"
                    :close-on-click-modal="false">
      <add-or-edit-plant ref="addOrEditPlantDOM" :key="addOrEditPlantKey" :plantInfo="currPlantInfo" @createOrEditPlantSucc="createOrEditPlantSucc"></add-or-edit-plant>
      <div slot="footer" class="dialog-footer">
        <el-button @click="resetAddOrEditPlantForm">{{ $t('cancel') }}</el-button>
        <el-button type="primary" @click="savePlantInfo">{{ $t('determine_n_ser') }}</el-button>
      </div>
    </el-dialog>
    <!-- 添加编辑电站弹层eee -->
  </div>
</template>

<script>
  import plantList from '@/views/plantManagement/components/plantList.vue'
  import addOrEditPlant from '@/views/plantManagement/components/addOrEditPlant.vue'
  import CountTo from 'vue-count-to'
  import {getPlantTotalData} from '@/api/plant'
  import {formatPowerNumber,getUnitByNumber} from '@/utils/index'
  

  export default {
    components: { plantList, addOrEditPlant ,CountTo},
    data(){
      return{
        cardList:[
          {label:this.$t('total_power_generate'), value:0,unit:"kWh",className:"base-background-color-1" , img:require('@/assets/device_list/generation2.png') },
          {label:this.$t('WvkXJdZD_zTizSWff_sIZrg'), value:0,unit:"kWp",className:"base-background-color-2" ,img:require('@/assets/device_list/component2.png') ,
            // imgStyle:{height:'62px', marginTop:'10px'}
          },
            {label:this.$t('HPEVdTKC_FLJdRaUy_mdWmX'), value:0,unit:"￥",className:"base-background-color-3" ,img:require('@/assets/device_list/revenue2.png') ,
            // imgStyle:{height:'62px', marginTop:'10px'}
          },
        ],
        queryFormData:{
          status:undefined,
          plantName:''
        },
        rules:{

        }, 
        optionPlantTitle:this.$t('add_plant'),
        dialogFormVisible:false,   
        addOrEditPlantKey:+new Date(),
        currPlantInfo:{},
      }
    },
    watch:{
      // "$i18n.locale": function (n,o) {//
      //   console.log("语言变化，清除谷歌地图引用全局变量")
      //   window.google = undefined;        
      // },
      
    },
    provide(){//提供给子组件的参数
        return {
            superParams:this
        }
    },
    computed:{
      statusOptions(){
        return this.$store.getters['common/getDeviceStatusList']
      },
     
      computedCardList(){//用来国际化处理
        return [
          this.$t('total_power_generate'), this.$t('WvkXJdZD_zTizSWff_sIZrg'), this.$t('HPEVdTKC_FLJdRaUy_mdWmX'), 
        ];
      },
    },  
    methods:{
      searchTable(){
        // console.log(this.queryFormData,"cccc")
        let q = {pageNum:1}
        this.$refs.plantListDOM.queryList({...this.queryFormData, ...q})
      },
      addPlant(){
        // console.log(this.queryFormData,"cccc")
        if(!this.currPlantInfo.id){
          this.dialogFormVisible = true;
        }else{
          this.currPlantInfo = {};
          this.addOrEditPlantKey = +new Date() + '_addOrEditPlantKey';
          this.$nextTick(()=>{
            this.dialogFormVisible = true;
          })
        }
        
      },
      savePlantInfo(){
        this.$refs.addOrEditPlantDOM.submitForm()
      },
      resetAddOrEditPlantForm(){
        this.dialogFormVisible = false
        this.$refs.addOrEditPlantDOM.resetForm();
        this.$baseEventBus.$emit('closeAddOrEditPlantDialog')        
      },
      openFn(){
        this.$baseEventBus.$emit('openAddOrEditPlantDialog')        
      },
      editHandleClickFn(plantInfo){
        // this.currPlantInfo = {...plantInfo.plantFrominfo, ...plantInfo};
        for(let key in plantInfo){
          if(plantInfo[key] === null) plantInfo[key] = '';
        }
        this.currPlantInfo = plantInfo;
        console.log("编辑电站信息",plantInfo)
        this.$nextTick(()=>{
          
          if(this.$refs.addOrEditPlantDOM && this.$refs.addOrEditPlantDOM.updateMapByPlantInfo) {
            this.dialogFormVisible = true;
            this.$refs.addOrEditPlantDOM.updateMapByPlantInfo(plantInfo);
            return;
          }
          this.dialogFormVisible = true;
          
        });
        
      },
      //获取所有电站统计数据
      async getPlantTotalData(){
      
        let data = await getPlantTotalData({});
        if(data.code === 200 || data.code === 0){  
         //只能转化获取单位和转化值
          this.cardList[0].unit = getUnitByNumber(data.data.etotalSum, 'kWh');
          this.cardList[0].value = formatPowerNumber(data.data.etotalSum, 'kWh', 2);

          // this.cardList[1].value = data.data.nominalPower / 1000;//服务器返回的是W，转kW要÷1000
          this.cardList[1].unit = getUnitByNumber(data.data.nominalPower, 'W');
          this.cardList[1].value = formatPowerNumber(data.data.nominalPower, 'W', 2);

          this.cardList[2].value = data.data.etotalMoneyText;
          this.cardList[2].unit = data.data.unit;
         
        }        
      },
      //创建或修改电站成功
      createOrEditPlantSucc(res){
        if(res.code === 200) {
          this.dialogFormVisible = false;
          this.searchTable();
          this.getPlantTotalData();
        }
      },
    },
    destroyed(){//注销监听器和图表，防止内存过意
     
    },
    created(){
      //获取所有电站统计数据
       this.getPlantTotalData();
       
    },
    mounted(){
      this.searchTable()
    }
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
.card-list-item{
  border-radius:8px;
  // color: #fff;
  .card-list-item-head{
    padding: 10px;
    padding-bottom: 0;
    .card-list-item-head-text-box{
      line-height: 54px;
    }
    img{
      width: 54px;
      height: 54px;
    }
  }
  .card-list-item-content{
    line-height: 70px;
    background-color: $--color-primary-light-9_7;
    box-sizing: border-box;
    margin: 10px;
    padding: 0;
    border-radius: 8px;
    .card-list-item-content-unit{
      color: $Gray-11;
    }
  }
  border: 1px solid $Gray-4;
  height: auto;
  box-sizing: border-box;
}
.search-form{
  .el-form-item {
    margin-bottom: 0;
  }
}
.plant-list-query-form-last-item{margin-right: 0px;}
</style>