<template>
  <div>
    <el-row class="diy-slider-box" v-if="!range">
      <el-col :span="1" class="mr-10" v-if="!$isMobile()">0%</el-col>
      <el-col :span="19" style="margin-top: -2px;">
          <el-slider :max="max" :step="1" v-model="val" :min="min"  :format-tooltip="formatTooltip" @change="socChange" :style="{width: '100%'}"  :show-tooltip="false" >
          </el-slider>
          <div class="diy-slider-text-box" >
            <el-tag size="small" type="primary" class="diy-slider-text-tag" :style="{left: val + '%'}" >{{ val + '%'}}</el-tag>
          </div>
      </el-col>
      <el-col :span="2" class="text-r ml-10" v-if="!$isMobile()">100%</el-col>
    </el-row>    

    <el-row class="diy-slider-box" v-else>
      <el-col :span="1" class="mr-10" v-if="!$isMobile()">0%</el-col>
      <el-col :span="19" style="margin-top: -2px;">

          <el-slider :max="max" :step="1" v-model="val" :min="min"  :format-tooltip="formatTooltip"  :style="{width: '100%'}"  
          :range="range" @input="socChange" :tooltip-class="'is-light diy-my-popper diy-my-popper-2'" :marks="marks">
          </el-slider>
          <!-- <div class="diy-slider-text-box" >
            <el-tag size="small" type="primary" class="diy-slider-text-tag diy-slider-text-tag-range diy-slider-text-tag-range-1" :style="{left: val[0] + '%'}" >{{ rangeTextList2[0] + ':' + val[0] + '%'}}</el-tag>  
            <el-tag size="small" type="warning" class="diy-slider-text-tag diy-slider-text-tag-range diy-slider-text-tag-range-2" :style="{left: val[1] + '%'}" >{{ rangeTextList2[1] + ':' +val[1] + '%'}}</el-tag>
          </div> -->
      </el-col>
      <el-col :span="2" class="text-r ml-10" v-if="!$isMobile()">100%</el-col>
    </el-row>

    
  </div>
</template>

<script>
  export default {
    // name:"",
    data(){
      return{
        val: 10,
        marks: {
          10: 'Min 10%',
        },
        sessionVal: this.value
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
      min:{
        type:Number,
        default:0
      },
      max:{
        type:Number,
        default:100
      },
      value:{
          type: [Number,Array],
          default: () => {},

      },
      limitMin:{//限制最小值
        type:Number,
        default:10
      },
      range:{
        type:Boolean,
        default:false
      },
      rangeTextList:{
        type:Array,
        default(){
          return ['cd','fd']
        }
      }
    }, 
    computed:{
      rangeTextList2(){
        if(this.rangeTextList[0] == 'cd' && this.rangeTextList[1] == 'fd'){
          return [this.$t('charge_n_ser'), this.$t('discharge')];
        }else{
          return this.rangeTextList
        }
      }
    },   //this.$t('discharge') : this.$t('charge_n_ser')
    watch: {
      value(newValue, oldValue) {
        this.val = newValue
      },
    },
    created(){},
    mounted(){
      this.val = this.value
    },
    methods:{
      formatTooltip(val){
        if(this.range){
          //判断元素在数组中的索引
          let index = this.val.findIndex((item)=>{
            return item == val
          });
          return `${this.rangeTextList2[index]}:${val}%`
        }else{
          return `${val}%`
        }
       
      },
      socChange(){
        if(this.range){
          if(this.val[0] < 10) {//判断最小值
            this.$nextTick(function(){
              this.val[0] = 10;
              this.sessionVal[0] = 10;
            })
            
            // return this.$baseMessage('最小值不能小于10%', 'warning');
          }
          //第一个值必须小于第二个值
          if(this.val[0] >= this.val[1]) {
            this.$nextTick(function(){
              this.val[0] = this.val[1] - 1;
            })
            
            // return this.$baseMessage('充电SOC必须小于放电SOC', 'warning');
          }

        }else{
          if(this.val < this.limitMin) this.val = this.limitMin;
        }
        this.$emit('input', this.val)
        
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
.diy-slider-box{
  .diy-slider-text-box{
    width: 100%;
    position: relative;
    .diy-slider-text-tag{
      position: absolute;
      z-index: 100;
      width: 40px;
      text-align: center;
      margin-left: -20px;
      top: 0;
      margin-top: -3px;
      &.diy-slider-text-tag-range{
        width: auto;
        margin-left:0;
      }
    }
    
  }
  
}

</style>