<template>
   <!-- 自定义echart legend组件 sss-->
   <div class="diy-echart-legend mg-20" :class="$isMobile() ? 'flex-wrap' : 'flex-center'">
    <template v-for="(item, index) in list" >
      <div class="diy-echart-legend-item mr-25" :key="index" v-if="item.type" 
        @click="legendItemClick(item, index)"
        :class="item.disabled ? 'diy-echart-legend-item-disabled' : '' " >
        <span class="mr-5 diy-echart-legend-item-icon" :style="{color: item.disabled ? '#ccc' : colorList[index] }">{{ '\u25CF' }}</span>
        <span class="diy-echart-legend-item-text mr-10">{{ item.text }}</span>
        <el-tooltip :popper-class="$isMobile() ? 'diy-my-popper w-90' : 'diy-my-popper'"   class="item" effect="light" :content="item.notice" placement="bottom-start" 
          v-if="typeof item.notice == 'string'">
          <a class="diy-echart-legend-item-notice"><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
        </el-tooltip>
        <el-tooltip :popper-class="$isMobile() ? 'diy-my-popper w-90' : 'diy-my-popper'"    class="item" effect="light"  placement="bottom-start" 
          v-else-if="typeof item.notice == 'object'" >
          <div slot="content" class="pl-5 pr-5">
            <p v-for="(v,i) in item.notice" :key="i">{{ v }}</p>
          </div>
          <a class="diy-echart-legend-item-notice"><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
        </el-tooltip>          
       
      </div>
    </template>
    
  </div>
  <!-- 自定义echart legend组件 eee-->
</template>

<script>
  export default {
    // name:"",
    data(){
      return{
        list:this.legendList,
        colorList:this.$store.getters['echartsConfig/getColorList']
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
      legendList:{
        type:Array,
        default(){
          return []
        }
      }
    }, 
    // computed:{},   
    watch:{},
    created(){},
    mounted(){},
    methods:{
      legendItemClick(item, index){
        item.disabled = !item.disabled;
        this.$emit('legendItemClick', {currItem:[item, index], list:this.list})
      }
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
  .diy-echart-legend{
    width: 100%;
    .diy-echart-legend-item{
      cursor: pointer;
      &.diy-echart-legend-item-disabled{
        color: #ccc;
        // .diy-echart-legend-item-notice svg{color: #ccc;}
      }
      .diy-echart-legend-item-notice{
        vertical-align: text-top;
      }
    }
  }
</style>