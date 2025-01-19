<template>
  <div class="diy-step-box-map pl-10 pr-10 ">

    <el-row :gutter="3" class="diy-step-container">
      <el-col :span="8" class="diy-step-item" v-for="(item,index) in diyStepList" :key="index" :class="getStepClassNameByStatus(item.step)">
        <div class="diy-step-item-bar"></div>
        <div class="diy-step-item-content mt-20">
          <div>
            <b>{{ item.title }}</b> 
            <p v-if="!$isMobile()">{{ item.description }}</p>           
          </div>
        </div>
      </el-col>
    </el-row>
    
    <div v-if="$isMobile()" class="mt-20">
      <template v-for="(item,index) in diyStepList" >
        <b :key="index" v-if="index+1 === currStep">{{ item.description }}</b>
      </template>
    </div>

    <div class="step-content pl-10 pr-10">
      <first-step v-show="currStep === 1" ref="firstStepDOM" :plantId="plantId" @plantChange="plantChangeFn"></first-step>
      <second-step v-show="currStep === 2" ref="secondStepDOM" v-if="secondStepHasLoad" :plantId="plantId"></second-step>
      <third-step v-show="currStep === 3" ref="thirdStepDOM" v-if="thirdStepHasLoad" :plantId="plantId"></third-step>
    </div>

    <div class="mt-30 text-c" v-if="currStep < 3">
      <p class="step-index-footer-notice">请填写完整后，再进行下一步</p>
    </div>

    <div class="flex-flex-end mt-20 step-index-footer-btns">     
      <el-button  @click="handlePrev" plain v-if="currStep > 1" size="middle" :class="$isMobile() ? 'w-50' : '' "><i class="el-icon-arrow-left mr-5"></i>上一步</el-button>
      <el-button type="primary" @click="nextStep" v-if="currStep < diyStepList.length" 
      :class="$isMobile() ? (currStep === 1 ? 'w-100' : 'w-50') : '' "
      size="middle">下一步<i class="el-icon-arrow-right ml-5"></i></el-button>
      <el-button type="primary" v-if="currStep === diyStepList.length" @click="nextStep" size="middle" :class="$isMobile() ? 'w-50' : '' ">完成<i class="el-icon-check ml-5"></i></el-button>
    </div>
  </div>
</template>

<script>
  import firstStep from '@/views/intelligent/components/firstStep'
  import secondStep from '@/views/intelligent/components/secondStep'
  import thirdStep from '@/views/intelligent/components/thirdStep'
  import { saveIntelligentDevice, addRates, addScheduleMode} from '@/api/intelligent'

  export default {
    // name:"",
    data(){
      return{
        currStep:1,
        processStatus:'process',
        finishStatus:'finish',
        diyStepList:[
          {title:"Step1",description:"选择设备填写设备基本信息",step:1},//已完成、操作中
          {title:"Step2",description:"配置电价",step:2},//已完成、操作中、未操作
          {title:"Step3",description:"选择调度模式",step:3},//已完成、操作中、未操作
        ],
        secondStepHasLoad:false,
        thirdStepHasLoad:false,
        allParam:[],//3个步骤所有提交的参数
        currPlantInfo:{//当前电站信息
            device:[],
            country:'China',
            unit:'RMB'
        }
      }
    },
    components:{
      firstStep,
      secondStep,
      thirdStep
    },
    provide(){//提供给子组件的参数
        return {
            superParams:this
        }
    },
    // inject: ['superParams'],//父组件提供参数
    props:{
      // 修改模式下传递的电站id
      plantId:{
        type:Number,
        default:0
      }
    }, 
    // computed:{},   
    watch:{
      currStep(n,o){
        if(n === 2) this.secondStepHasLoad = true;
        if(n === 3) this.thirdStepHasLoad = true;
      }
    },
    created(){

    },
    mounted(){},
    methods:{
      plantChangeFn(info){
        this.currPlantInfo = info;
      },
      getStepClassNameByStatus(status){        
        if(status < this.currStep){
          return 'diy-step-status-finish'
        } else if(status === this.currStep){
          return 'diy-step-status-process'
        } else if(status > this.currStep){
          return 'diy-step-status-wait'
        }
      },
      handlePrev(){
        this.currStep--;
      },
      nextStep(){
        if(this.currStep === 1){
          this.$refs.firstStepDOM.submitForm().then(async (res) => {
            console.log('完成第一步',res)
            const result = await this.saveIntelligentDevice(res)
            if([0,200].includes(result.code)) this.currStep++;
          })
        }
        else if(this.currStep === 2){
          this.$refs.secondStepDOM.submitForm().then(async (res) => {
            console.log('完成第2步',res)
            const result = await this.addRates(res)
            if([0,200].includes(result.code)) this.currStep++;
          })
        }
        else if(this.currStep === 3){
          this.$refs.thirdStepDOM.submitForm().then(async (res) => {
            console.log('完成第3步',res)
            const result = await this.addScheduleMode(res)
            if([0,200].includes(result.code)) this.$emit('finished',res);
            
          })
        }
      },
      // 保存或更新电站下支持智能调度的设备[第一步骤]
      async saveIntelligentDevice(formData){       
        this.allParam[0] = formData;
        let res = await saveIntelligentDevice({
          plantId:formData.plantId,
          serialNum:formData.deviceSn,
          deviceType:formData.deviceType,
          princeSourceId: formData.princeSourceId,
        });
        return res
      },
      // 保存电价来源和税费信息[第2步骤]
      async addRates(formData){
        this.allParam[1] = formData;
        let sourceList = ['nordpool','octopus']
        formData.plantId = this.allParam[0].plantId;
        console.log('第二步最终提交的参数',formData)
        let res = await addRates(formData)
        return res

      },
      // 保存调度模式[第3步骤]
      async addScheduleMode(formData){
        this.allParam[2] = formData;
        let sourceList = ['nordpool','octopus']
        formData.plantId = this.allParam[0].plantId;
        console.log('第3步最终提交的参数',formData)
        let res = await addScheduleMode(formData)
        return res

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
.diy-step-box-map{
  // max-height: 68vh; 
  // overflow-x: hidden;
  // overflow-y: auto;
  .step-index-footer-btns{
    border-top: 1px solid $Gray-4;
    margin-left: -30px;
    margin-right: -30px;
    padding-top: 15px;
    padding-left: 40px;
    padding-right: 20px;
  }
  .step-index-footer-notice{
    color: $Gray-11;
  }
  .step-content{
    max-height: calc(100% - 150px);
    max-height:50vh;
    overflow-x: hidden;
    overflow-y: auto;
  }
}
.diy-step-container{  
  .diy-step-item{
    &:first-child{
      .diy-step-item-bar{
        border-top-left-radius: 5px;
        border-bottom-left-radius: 5px;
      }
      
    }
    &:last-child{
      .diy-step-item-bar{
        border-top-right-radius: 5px;
        border-bottom-right-radius: 5px;
      }
      
    }
    .diy-step-item-bar{
      width: 100%;
      height: 5px;
      border:1px solid $base-color-default;
      box-sizing: border-box;
    }
    &.diy-step-status-finish{
      .diy-step-item-bar{
        background-color: $base-color-default;        
      }
      .diy-step-item-content{
        color: $base-color-default;
      }
    }
    &.diy-step-status-process{
      .diy-step-item-bar{
        // @include gradient-bg(#fff,rgba(80,148,28,0.38));
        background-color: rgba(80, 148, 28, 0.38);
        border: 0.5px solid $base-color-default;
      }
      .diy-step-item-content{
        color: $base-color-default;
      }
      
    }
    &.diy-step-status-wait{
      .diy-step-item-bar{
        background: rgba(0, 0, 0, 0.08);
        border: none;
      }
      .diy-step-item-content{
        color: $base-color-gray;
      }
    
    }

  }
}

</style>