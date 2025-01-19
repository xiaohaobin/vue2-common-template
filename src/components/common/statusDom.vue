<template>
  <div class="status-dom">
    <el-tag type="success" size="small" v-if="deviceStatus == 1">
       <span  class="status-dom-dot">{{ (showDots ? '•' : '') }}</span>
       <span class="status-dom-text fs-14">{{ getStatusItem(deviceStatus).txt }}</span>
      </el-tag>
    <el-tag type="info" size="small" v-else-if="deviceStatus == -1">
       <span  class="status-dom-dot">{{ (showDots ? '•' : '') }}</span>
       <span class="status-dom-text fs-14">{{ getStatusItem(deviceStatus).txt }}</span>
      </el-tag>
    <el-tag type="danger" size="small" v-else-if="deviceStatus == 3">
       <span  class="status-dom-dot">{{ (showDots ? '•' : '') }}</span>
       <span class="status-dom-text fs-14">{{ getStatusItem(deviceStatus).txt }}</span>
      </el-tag>
      <span v-else>{{ deviceStatus }}</span>
  </div>
</template>

<script>
  export default {
    // name:"",
    data(){
      return{
        statusList:this.$store.getters['common/getDeviceStatusList'],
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
      deviceStatus:{
        type:[Number,String],
        default:''
      },
      showDots:{
        type:Boolean,
        default:false
      }
    }, 
    // computed:{},   
    watch:{},
    created(){},
    mounted(){},
    methods:{
      getStatusItem(n){
        let list = this.statusList.filter((item,index)=>{
          return item.status == n
        });
        if(list[0] && list[0].langKey) list[0].txt = this.$t(list[0].langKey);
        return list[0] || {};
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
.status-dom{
  .el-tag{
    border:none;
    line-height: 28px;
    display: inline-block;
    height: 28px;
  }
  .status-dom-text{color:$base-font-color;}
  .status-dom-dot{
    font-size: 16px;
      vertical-align: bottom;
  }
}

</style>