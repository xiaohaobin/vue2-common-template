<template>
  <div class="tree-box base-box-style">
      <plant-devices-tree :tree_data="treeData" @curr_node_change="currNodeDataChangeFn" @node_click="nodeClickEventFn" 
      ref="xhbOrgTreeDOM" :no_data_notice=" $t('no_data') " class="pl-10 pr-10 pb-10 pt-20" :key="treeKey" v-if="alreadyGetData"></plant-devices-tree>
    

    <div class="device-management-prot ">       
        <el-button type="primary" @click="addDataLog" icon="el-icon-circle-plus-outline" plain size="middle" class="fs-16">{{ $t('auth_add_datalog_n_ser') }}</el-button>    
        <div class="device-management-prot-fold-box flex-flex-end mt-20">
          <el-link :underline="false" :title="$t('zocNgmgZ_yiTMFZaZ_ZevGM')" @click="foldEvent"><svg class="iconpark-icon"><use href="#shouqi"></use></svg></el-link>
        </div>    
    </div>

        <!--  添加采集器 sss-->    
        <add-or-edit-datalog ref="addOrEditDatalogDOM" :currPlantId="parentParam.plantId" @initPlantListEvent="initPlantListEvent"></add-or-edit-datalog>
        <!--  添加采集器 eee-->
  </div>
</template>

<script>
  import plantDevicesTree from '@/views/plantManagement/components/plantDevicesTree'
  import {getPlantTree} from '@/api/common'
  import { deviceDetailsInverterMixins } from '@/views/plantManagement/minxins/device-details-inverter-mixins'

  import addOrEditDatalog from '@/components/common/addOrEditDatalog'
  

  export default {
    name:"deviceLeftModule",
    mixins:[deviceDetailsInverterMixins],
    data(){
      return{        
        plantList:[],
        treeData: [],
        treeKey:+new Date(),
        alreadyGetData:false,//树数据是否已经请求了
        currPlant:{},
      }
    },
    components:{plantDevicesTree,addOrEditDatalog},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    // computed:{},   
    watch:{
      treeData(n,o){
        this.$nextTick(()=>{
          this.treeKey = (+new Date() + '_treeKey');
        })
      }
    },
    async created(){
      let p = localStorage.getItem('device-details-param');
      if(p) this.parentParam = JSON.parse(p);

      this.$baseEventBus.$on('plantChange', this.handlePlantChange)

    },
    async mounted(){           
    },
    methods:{  
      initPlantListEvent(plantList){
        this.plantList = plantList;
        this.getPlantTreeFn();
      },   
      async getPlantTreeFn(){
        try {        
          await this.getPlantTree(this.parentParam.plantId);
        } catch (error) {
          console.log('eee',error)
        }
      },
       
      handlePlantChange(param){
        this.getPlantTree(param);
      },
      //重新树数据
      reTreeData(OSSTreeData){
        let deviceTypeList = this.$store.getters['common/getDeviceTypeList'];
        OSSTreeData.forEach((item)=>{
          //第一层节点
          if(item.children){
            item.children.forEach((item2)=>{
              //第二层节点--采集器节点设置路由  
              if(item2.children){
                item2.children.forEach((item3)=>{
                  //第三层节点 --设备节点设置路由              
                  addPropByItem(item3);
                });
              }         
              
            });
          }
          
        });
        return OSSTreeData;

        function addPropByItem(item3){
          deviceTypeList.forEach((item4)=>{
            if(item4.value == item3.type) {
              item3['detailsPageRouterPath'] = item4['detailsPageRouterPath'];
              item3['detailsPageRouterName'] = item4['detailsPageRouterName'];
            }
          });
        }
      },
      addDataLog(){
        this.$refs.addOrEditDatalogDOM.dialogFormVisible = true;
      },         
      //当前选择树节点发生改变
      currNodeDataChangeFn(data){
        console.log("currNodeDataChangeFn",data);
        //根据当前节点id查当前节点相关数据
      },
      async nodeClickEventFn(a,b){
         //设置存储DTC
         await this.toSetDtcStorage(a[0]);   
        // @treeNodeClick="treeNodeClickFn"
         await this.$emit('treeNodeClick', a)
      },
      //点击折叠
      foldEvent(){
        this.$emit('foldEvent',{})
      },
      async getPlantTree(plantId){          
          
          let res = await getPlantTree({plantId: plantId });
          // console.log(this.plantList,"this.plantList")
          this.plantList.forEach((item)=>{
            if(item.id == plantId) {
              // console.log(item , plantId, '........')
              this.currPlant = item;
              this.parentParam.plantId = this.currPlant.id;
              this.$store.dispatch('common/setCurrPlant', item)
            }
          })
          //处理电站关系树根节点
          res.data.name = this.currPlant.plantName;
          res.data.parentId = 0;
          res.data.type = "plant";
          let treeData = this.reTreeData([res.data])
          
          this.treeData = treeData;
          this.$nextTick(()=>{
            this.alreadyGetData = true;
          })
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
.tree-box{
  box-sizing: border-box;
  height: $base-device-details-left-module-height;
  overflow: auto;
  // padding: 10px;
  position: relative;
  border-right: 1px solid $Gray-4;
  border-top-left-radius: 8px;
  border-bottom-left-radius: 8px;
  &.base-box-style{padding: 0;}
  .device-management-prot{
    position: absolute;
    z-index: 100;
    text-align: center;
    width: 100%;
    bottom:0%;
    cursor: pointer;
    background-color: $base-page-module-children-color;
  }
}
.device-management-prot-fold-box{
  padding: 10px 20px;
  border-top: 1px solid $Gray-4;
}

</style>