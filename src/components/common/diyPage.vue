<template>
  <div class="flex-flex-end">
    <el-pagination
    background
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      :current-page="mainCurrentPage"
      :page-sizes="pageSizeList"
      :page-size="pageSize"
      layout="total, sizes, prev, pager, next, jumper"
      :total="total">
    </el-pagination>
  </div>
</template>

<script>

  export default {
    name:"diyPage",
    data(){
      return{
        mainCurrentPage:3,
        pageSizeList:[5, 10, 15, 20],
        pageSize:10,
        // total:400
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
      total:{
        type:Number,
        default: 0
      },
      currentPage:{
        type:Number,
        default: 1
      },
    }, 
    // computed:{},   
    watch:{},
    created(){
      this.mainCurrentPage = this.currentPage
    },
    mounted(){
      
    },
    methods:{
      handleSizeChange(val) {
        // console.log(`每页 ${val} 条`);
        this.mainCurrentPage = 1;
        this.pageSize = val;
        this.$emit('handleSizeChange',val);

      },
      handleCurrentChange(val) {
        // console.log(`当前页: ${val}`);
        this.mainCurrentPage = val;
        this.$emit('handleCurrentChange',val);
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