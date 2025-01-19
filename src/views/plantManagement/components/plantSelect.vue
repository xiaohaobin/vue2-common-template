<template>
  <div>
    <el-select v-model="plantId"  @change="changeFn" style="width: 100%;" filterable>
      <el-option :label="$t('all_status')" :value="''" ></el-option>
      <el-option v-for="(val, key) in plantList" :key="key" :label="val.plantName" :value="val.id" ></el-option>
    </el-select>
  </div>
</template>


<script>
  import {getPlantBasicList} from '@/api/plant'

  export default {
    // name:"",
    data(){
      return{
        plantList:[],
        plantId:this.value,
      }
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{
      value:{
          type: [String,Number],
          default:''
      },
    },
    model: {
      prop: 'value',        // 指定 v-model 要绑定的参数叫什么名字，来自于 props 中定义的参数
      event: 'change',    // 指定要触发的事件名字，将被用于 $emit
    }, 
    computed:{
     
    },   
    watch:{
      value(newValue,oldVal) {
        this.plantId = newValue;
        // this.$emit('change', newValue);//父子组件双向数据绑定value输入
      },
    
    },
    async created(){
      await this.initPlantList();
    },
    mounted(){},
    methods:{
      //初始化电站列表
      async initPlantList(){
        this.plantList = await this.$store.getters['common/getPlantList'];
        if(!(this.plantList && this.plantList.length > 0)){
          let res = await getPlantBasicList();
          this.plantList = res.data;         
        }
        
      },
      changeFn(){
        this.$emit('change',this.plantId)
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