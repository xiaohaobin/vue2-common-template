<template>
  <div class="xhb-org-tree">
    <div class="pl-10 pr-10 pb-10">
        <el-input
        :placeholder="$t('AgEGUWrc_QUBRkqfS_owuEC')"
        suffix-icon="el-icon-search"
        v-model="filterText">
        </el-input>
    </div>
    
    <div class="el-tree-box-div" @click.stop="clickPage">
      <el-tree
              ref="treeData"
              :data="treeData"        
              node-key="id"
              default-expand-all
              :empty-text=" descriptionText "
              @node-click="nodeClickEvent"
              :props="defaultProps"
              :filter-node-method="filterNode"
              :highlight-current="true"
              :current-node-key="initCurrNode"
              :expand-on-click-node="false">

                    <div class="custom-tree-node " slot-scope="{ node, data }">
                        <div class="flex-flex-start" :node-id="node.id">
                            <svg class="iconpark-icon mr-5" v-if="data.type"><use :href="getHrefValByNodeType(data,node)"></use></svg>
                            <div class="flex-flex-start"> 
                                <div >{{ getNameByNodeType(data,node) + '-' }}</div>
                                <div class="device-sn-span text-overflow">{{ data.name }} </div>
                            </div>
                         
                            <!-- <el-link :underline="false" type="success" icon="el-icon-success" v-if="data.status === 1" class="ml-5"></el-link>
                            <el-link :underline="false" type="danger" icon="el-icon-error" v-if="data.status === 2" class="ml-5"></el-link>
                            <el-link :underline="false" type="info" icon="el-icon-remove" v-if="data.status === -1" class="ml-5"></el-link> -->
                        </div>       
                      </div>
                </el-tree>
              </div>
            </div>
</template>

<script>
  import Tree from '@/utils/treeDataTodo'
//   import i18n from '@/i18n'

  export default {
    name:"plantDevicesTree",
    data(){
      return {
            filterText: '',
            treeData:[],
            defaultProps: {
                children: 'children',
                label: 'name',
                nodeType:'nodeType'
            },
            currNode:null,//当前操作节点数据
            currNodeObj:null,//当前操作节点
            isAddRootNode:false,//是否添加根节点
            treeTodoFn:null,//树状数据处理器
            initCurrNode:0,
            deviceTypeList:this.$store.getters['common/getDeviceTypeList'],
        }
    },
    // components:{
       
    // },
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{
        tree_data:{//树节点加载数据
            type: Array,
            default: []
        },
        no_data_notice:{//空数据提示
            type: String,
            default: 'no_data'
        },
        // initCurrNode:{
        //     type:[String, Number],
        //     default:0
        // }
    },
    computed:{
        descriptionText(){
            let res = '';
            res = this.no_data_notice == 'no_data' ? this.$t('no_data') : this.no_data_notice;
            return res;
        }
    },   
    watch:{
      currNode(n,o){
          this.$nextTick(()=>{          
              if(this.currNode){
                  //根据所选节点数据获取树节点对象
                  this.currNodeObj = this.$refs.treeData.getNode(this.currNode);
              }
              else{
                  this.currNodeObj = null;
              }
              
              this.$emit('curr_node_change', [this.currNode,this.currNodeObj] );
          });
      },
      filterText(val) {
        this.$refs.treeData.filter(val);
      }
    },
    created(){
       
       //复制子组件数据
       this.treeData = JSON.parse(JSON.stringify(this.tree_data));
        // //定义树状处理器函数
        if(typeof Tree == "function"){
            this.treeTodoFn = new Tree({id: "id", pId: "parentId", children: "children"});
        }
        try {
            let p = localStorage.getItem('device-details-param');
            if(p) p = JSON.parse(p);
            this.initCurrNode = p.mainId
        } catch (error) {
            console.error('无法解析当前树节点数据：',error)
        }
        
       
        
    },
    async mounted(){
      
    },
    methods:{
       
        //选中节点
        async nodeClickEvent(data, node){
            // let deviceTypeList = await this.$store.getters['common/getDeviceTypeList'];
            let clickNode = this.deviceTypeList.filter((item)=>{
                return item.value == data.type
            });
            if(clickNode.length === 0) return this.$baseMessage( this.$t('ZzVmCoqZ_iAdTTmOO_hbmmX') +'（'+ data.type +'）', 'warning');
            // console.log(data,node,"data,node")
            if(node.level === 2){//采集器
                data.detailsPageRouterPath = "datalogDetails";
                data.detailsPageRouterName = "DatalogDetails";  
            }
            else if(node.level === 4){//电池
                data.detailsPageRouterPath = "batteryDetails";
                data.detailsPageRouterName = "BatteryDetails";  
            }
            else if(node.level === 5){//电池包
                data.detailsPageRouterPath = "BMDetails";
                data.detailsPageRouterName = "BMDetails"; 
            }
            data.mainId = data.id;
            
            data.plantId = this.treeData[0].id;
            data.deviceTypeName = data.type;
            let plantList = await this.$store.getters['common/getPlantList'];
            plantList.forEach((item)=>{
                if(item.id == data.plantId) data.plantName = item.plantName
            });
            //事件总线进行存储
            this.$baseEventBus.$emit('deviceDetailsParam',data)
           
            this.currNode = data;
            setTimeout(()=>{
                this.$emit('node_click', [data, node] );                
            },250)
            
          
        },       
        //根据节点类型返回对应标识图标svg 的href值
        getHrefValByNodeType(data,node){                 
            if(node.level === 1 || data.type == 'plant'){//电站
                return '#dianzhan'
            }            
            else{
                let list = this.deviceTypeList.filter((item)=>{
                    return data.type == item.value
                });
                if(list.length) return list[0].iconHref;
                return '#'
            }             
        },
        //根据节点类型返回类型name
        getNameByNodeType(data,node){                 
            if(node.level === 1 || data.type == 'plant'){//电站
                return this.$t('JDFSYiyQ_osCvHkyZ_ldflw');//'电站'
            }            
            else{
                let list = this.deviceTypeList.filter((item)=>{
                    return data.type == item.value
                });
                if(list.length) return list[0].bigTypeName;
                return this.$t('kwULeOBD_lEUJLLXT_YNcDf') //'未知节点'
            }             
        },
        //选中节点
        chooseNode(data) {
            // console.log(data,'data')
            this.addDialog = true;
            this.currNode = data;
        },
        remove(node, data) {
            const parent = node.parent;
            const children = parent.data.children || parent.data;
            const index = children.findIndex(d => d.id === data.id);
            children.splice(index, 1);
            this.currNode = null;
        
        },
        //随机生成id
        getIdByRandom(){
            if(!this.treeTodoFn) return;
            let list1 = this.treeTodoFn.treeToList(this.treeData);
            let existingIdList = [];
            list1.forEach((item)=>{
            existingIdList.push(item.id);
            });
            let maxNum = this.max(existingIdList);
            return (maxNum+1);
        },       
        //添加组织架构节点数据到树节点中
        createTreeNodeForORG(newChild,node){
            //pid为0则表明添加的节点是根节点
            newChild.parentId === 0 ? this.$refs.treeData.insertAfter(newChild,node) : this.$refs.treeData.append(newChild,node);           
        },
        //获取当前选中的节点
        getCurrentNodeFn(){
            console.log('读取当前树节点')
            return this.$refs.treeData.getCurrentNode()
        },
        /**
         * 获取数组元素最大值
         * @param {Array} arr 一维数组(里面皆是数字)
         * @return {Number}
         * */
        max: function(arr) {
            Array.prototype.max = function() {
                var max = this[0];
                var len = this.length;
                for (var i = 1; i < len; i++) {
                    if (this[i] > max) {
                        max = this[i];
                    }
                }
                return max;
            }
            return arr.max();
        },
          /**
         * 动态加载外部js文件
         * @param {String} path 本地路径，注意：末尾不要加“.js”后缀
         * @param {Function} callback 动态加载js成功的回调函数
         * */
        _loadJs(path, callback) {
            callback = !(typeof(callback) == "undefined") ? callback : function() {};
            var oHead = document.getElementsByTagName('HEAD').item(0);
            var script = document.createElement("script")
            script.type = "text/javascript";
            if (script.readyState) { //IE
                script.onreadystatechange = function() {
                    if (script.readyState == "loaded" || script.readyState == "complete") {
                        script.onreadystatechange = null;
                        callback();
                    }
                };
            } else { //Others: Firefox, Safari, Chrome, and Opera
                script.onload = function() {
                    callback();
                };
            }
            script.src = path + ".js";
            oHead.appendChild(script);
        },
        //过滤节点函数
        filterNode(value, data) {
            if (!value) return true;
            return data.name.indexOf(value) !== -1;
        },
        //执行树节点过滤方法
        filterTree(val){
            this.$refs.treeData.filter(val);
        },
        //(key) 待被选节点的 key，若为 null 则取消当前高亮的节点
        setCurrentKey(key){
            this.$refs.treeData.setCurrentKey(key);
        },
        //点击空白清除树节点选中状态
        clickPage(){
            console.log('点击白板');
            this.setCurrentKey(null);
            this.currNode = null;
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
a.tree-node{color: #000;}
a.tree-node.active{
  color: $base-color-default;
}
.xhb-org-tree{
    height: 85%;
    overflow: hidden;
    .el-tree-box-div{
        height: calc(100% - 52px);
        // height: calc(100% - 8.1vh);
        overflow: auto;
        .el-tree{
            min-width: 420px;
            width: auto;
            // .device-sn-span{width: 190px;}
        }
        
    }
}
</style>