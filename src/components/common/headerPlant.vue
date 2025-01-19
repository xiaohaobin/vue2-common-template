<template>  
  <div :class="isMobile ? 'isMobile' : 'w-100' ">
    <el-select v-model="plantId"  @change="selectChange" style="width: 100%;" filterable >
        <el-option v-for="(val, key) in plantList" :key="key" :label="val.plantName" :value="val.id" ></el-option>
      </el-select>
  </div>
</template>

<script>
  import { getPlantBasicList } from '@/api/plant'
  export default {
    name:"headerPlant",
    data(){
      return{
        plantId:undefined,
        plantList:[],
        isMobile:false
      }
    },
    methods:{
      async selectChange(){
        let currPlant = this.plantList.filter((item)=>{
          return item.id === this.plantId
        });       
        //设置全局当前电站
        await this.$store.dispatch('common/setCurrPlant', currPlant[0]);
        this.$baseEventBus.$emit('plantChange',this.plantId)
      },      
      //初始化电站列表
      async initPlantList(){
        this.plantList = await this.$store.getters['common/getPlantList'];
        if(!(this.plantList && this.plantList.length > 0)){
          let res = await getPlantBasicList();
          this.plantList = res.data;
        }
        this.plantId = this.plantList[0].id;
        await this.selectChange();
      }
    },
    async created(){
      // this.plantList = await this.$store.getters['common/getPlantList'];
    },
    async mounted(){
      if(document.documentElement.clientWidth <= 1024) this.isMobile = true;      
      await this.initPlantList();
    }
  }
</script>
<style scoped>
</style>

