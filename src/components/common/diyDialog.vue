<template>
  <div>自定义弹层</div>
</template>

<script>
  export default {
    // name:"",
    data(){
      return{}
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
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

<style lang="scss">
</style>