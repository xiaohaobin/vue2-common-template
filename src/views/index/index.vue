<template>
  <div>首页</div>
</template>

<script>
  export default {
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{},
    // name:"",
    data(){
      return{}
    }, 
    // computed:{},   
    watch:{},
    created(){},
    mounted(){},
    destroyed(){},
    methods:{},
 }
</script>

<style lang="scss">
</style>