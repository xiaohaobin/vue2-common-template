<template>
  <el-row>
      <el-col :span="24">
      <div class="system-title-box">
        <b>{{ mainText }}</b>      
      </div>
      <p v-if="subTitle.length" class="system-title-sub-box">{{ subTitle }}</p>
    </el-col>
  </el-row>
  
</template>

<script>
  export default {
    // name:"",
    data(){
      return{
        mainText:this.mainTitle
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
      mainTitle:{
        type:String,
        default:''
      },
      subTitle:{
        type:String,
        default:''
      },
    }, 
    // computed:{},   
    watch:{},
    created(){},
    mounted(){},
    methods:{},
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
  .system-title-box{
    padding-left: 10px;
    border-left: 3px solid $base-color-green;
  }
  .system-title-sub-box{
    color: $base-table-border-color;
  }
</style>
