<template>
  <div class="diy-tab-box " :class="vertical ? 'diy-tab-box-vertical' : '' ">
      <el-link :underline="false" class="diy-tab-item" :class="item.active ? 'active' : ''" v-for="(item,index) in diyTabList" :key="index" 
      @click="tabClick(item)">{{ item.name }}</el-link>
  </div>
</template>

<script>
  export default {
    // name:"",
    data(){
      return{
        diyTabList:this.list,
        currDiyTabSort:1,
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
      list:{
        type:Array,
        default(){
          return []
        }
      },
      vertical:{
        type:Boolean,
        default:false
      }
    }, 
    // computed:{},   
    watch:{},
    created(){

    },
    mounted(){},
    methods:{
      tabClick(item){
        if(this.currDiyTabSort == item.id) return;
        this.diyTabList.forEach(item => {
          item.active = false;
        });
        item.active = true;
        this.currDiyTabSort = item.id;
        
        this.$emit('tabClick',item)
        
      },
      currDiyTabSortChange(sort){
        this.currDiyTabSort = sort;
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
 .diy-tab-box{
    &.diy-tab-box-vertical{
      background-color: transparent;
      .diy-tab-item{
        display: block;
        &.active{
          color:#000;
          // background: $base-sub-menu-background;
          font-weight: bold;
          background: $Gray-2;
        }
      }
    }
    padding: 5px;
    // height: 48px;
    // line-height: 48px;
    border-radius: 8px;
    background: $base-menu-background;
    .diy-tab-item{
      font-size: 16px;
      padding: 10px 15px;
      border-radius: 8px;
      background-color:transparent;
      &.active{
        color:$base-color-default;
        background: $base-sub-menu-background;
        // font-weight: bold;
        // background: $Gray-2;
      }
    }
    
  }
</style>