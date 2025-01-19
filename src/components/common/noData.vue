<template>
  <div class="mt-30">
    <el-empty :description="descriptionText" :image="image" :image-size="180"></el-empty>
  </div>
</template>

<script>
// import i18n from '@/i18n'
  export default {
    // name:"",
    data(){
      return{
        image:require('@/assets/no_data.png'),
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
      description:{
        type:String,
        default:'no_data'
        // default:i18n.t('no_data'),//'暂无数据'
      },
    
    }, 
    computed:{
      descriptionText(){
        let res = '';
        res = this.description == 'no_data' ? this.$t('no_data') : this.description;
        return res;
      }
    },       
    watch:{},
    created(){
     
    },
    mounted(){},
    methods:{},
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss">
</style>