<template>
  <div>
    <common-fault></common-fault>
  </div>
</template>

<script>
  import commonFault from '@/views/plantManagement/components/commonFault'
  export default {
    // name:"",
    data(){
      return{}
    },
    components:{commonFault},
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