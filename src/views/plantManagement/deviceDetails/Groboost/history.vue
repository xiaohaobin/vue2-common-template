<template>
  <div>
    <common-history></common-history>
  </div>
</template>

<script>
  import commonHistory from '@/views/plantManagement/components/commonHistory'
  export default {
    // name:"",
    data(){
      return{}
    },
    components:{commonHistory},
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