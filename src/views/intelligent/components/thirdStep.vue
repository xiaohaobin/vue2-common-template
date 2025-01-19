<template>
  <div :class="!$isMobile() ? 'flex-center' : ''">
    <el-form ref="thirdStepForm" :model="formData" :rules="rules" size="small" label-width="auto" class="mt-30 mb-30" :label-position="labelPosition">
      <el-form-item label="" prop="SchedulingMode">
        <span slot="label">
          <span class="mr-5">调度模式</span>
          <el-tooltip  :popper-class="$isMobile() ? 'diy-my-popper max-w-90' : 'diy-my-popper'" class="item" effect="light" :content="getTipByListAndValue(SchedulingModeOptions,formData.SchedulingMode)" placement="bottom-start" >
            <a><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
          </el-tooltip>          
        </span>
        <el-select v-model="formData.SchedulingMode" placeholder="请选择调度模式"  :style="{width: $isMobile() ? '100%' : '250px'}" >
          <el-option v-for="(item, index) in SchedulingModeOptions" :key="index" :label="item.label"
            :value="item.value" :disabled="item.disabled"></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="" prop="FeedElectricityPrice" v-if="formData.SchedulingMode == 1">
        <span slot="label">
          <span class="mr-5">馈电电价</span>
          <el-tooltip :popper-class="$isMobile() ? 'diy-my-popper max-w-90' : 'diy-my-popper'"   class="item" effect="light" content="馈电电价（含税）大于此电价放电" placement="bottom-start" >
            <a><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
          </el-tooltip>          
        </span>
        <el-input v-model="formData.FeedElectricityPrice" placeholder="请输入馈电电价" clearable
          :style="{width: $isMobile() ? '100%' : '250px'}">
          <template slot="append">GBP/kWh</template>
        </el-input>
      </el-form-item>

      <el-form-item label="取电电价" prop="ElectricityPrice" v-if="formData.SchedulingMode == 1">
        <span slot="label">
          <span class="mr-5">取电电价</span>
          <el-tooltip :popper-class="$isMobile() ? 'diy-my-popper max-w-90' : 'diy-my-popper'"   class="item" effect="light" content="取电电价（含税）小于此电价充电" placement="bottom-start" >
            <a><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
          </el-tooltip>          
        </span>
        <el-input v-model="formData.ElectricityPrice" placeholder="请输入取电电价" clearable :style="{width: $isMobile() ? '100%' : '250px'}">
          <template slot="append">GBP/kWh</template>
        </el-input>
      </el-form-item>

      <el-form-item label="防逆流" prop="AntiReflux">
        <el-select v-model="formData.AntiReflux" placeholder="请选择防逆流"  :style="{width: $isMobile() ? '100%' : '250px'}">
          <el-option v-for="(item, index) in AntiRefluxOptions" :key="index" :label="item.label"
            :value="item.value" :disabled="item.disabled"></el-option>
        </el-select>
      </el-form-item>

      <!-- 防逆流为非使能状态才可以显示 -->
      <el-form-item label="" prop="FeedGridSettings" v-if="formData.AntiReflux !== 1">
        <span slot="label">
          <span class="mr-5">馈入电网设置</span>
          <el-tooltip :popper-class="$isMobile() ? 'diy-my-popper max-w-90' : 'diy-my-popper'"   class="item" effect="light" :content="getTipByListAndValue(FeedGridSettingsOptions,formData.FeedGridSettings)" placement="bottom-start" >
            <a><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
          </el-tooltip>          
        </span>
        <el-select v-model="formData.FeedGridSettings" placeholder="请选择馈入电网设置"  :style="{width: $isMobile() ? '100%' : '250px'}">
          <el-option v-for="(item, index) in FeedGridSettingsOptions" :key="index" :label="item.label"
            :value="item.value" :disabled="item.disabled"></el-option>
        </el-select>
      </el-form-item>
     
      <el-form-item :label="$t('LTYqPEfl_TxapeFSN_liRKF')" v-show="formData.SchedulingMode == 0" >               
        <diy-slider v-model="formData.charingSoc" :style="{width:$isMobile() ? 'auto' : '460px'}" ></diy-slider>
      </el-form-item>
      
      <el-form-item :label="$t('TXUubjNq_ofVOZaGJ_agRby')" v-show="formData.SchedulingMode == 0" >               
        <diy-slider v-model="formData.disCharingSoc" :style="{width:$isMobile() ? 'auto' : '460px'}" ></diy-slider>
      </el-form-item>
    </el-form>   

  </div>
</template>

<script>
  import diySlider from '@/components/common/diySlider'
  import {getScheduleMode} from '@/api/intelligent'

  export default {
    // name:"",
    data(){
      return {
        labelPosition:this.$isMobile() ? 'top' : 'right',
        formData: {
          SchedulingMode: 0,
          AntiReflux: 2,
          FeedGridSettings: 0,
          FeedElectricityPrice: undefined,
          ElectricityPrice: undefined,
          // soc: 10,
          // soc: [10,80],
          disCharingSoc: 10,
          charingSoc:100,
        }, 
      }
    },
    components:{diySlider},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{
       // 修改模式下传递的电站id
       plantId:{
        type:Number,
        default:0
      }
    }, 
    computed:{
      AntiRefluxOptions(){
        return [{
          "label": "禁止",
          "value": 0
        }, {
          "label": this.$t('bwWZeLSf_PNWuzKWj_xrEAq'),//"使能",
          "value": 1
        }, {
          "label": "自动",
          "value": 2
        }]
      },
      FeedGridSettingsOptions(){
        return [{
          "label": "允许光伏和电池馈入电网",
          "value": 0,
          "tip":"在设置“允许光伏和电池馈入电网”后,电池的能量也会允许馈入电网来获取收益。"
        }, {
          "label": "仅光伏馈入电网",
          "value": 1,
          "tip":"在设置“仅光伏馈入电网”后,在高电价时，会控制机器处于负载优先的模式。"
        }]
      },
      SchedulingModeOptions(){
        return [{
          "label": "自动模式",
          "value": 0,
          "tip":"自动模式开启后AI将每天为机器生成调度策略。"
        }, {
          "label": "手动模式",
          "value": 1,
          "tip":"手动模式需要配置充放电电价"
        }]
      },
      rules() {
        const _this = this;
        const PositiveNumberValidFn = function(rule, value, callback){
          if(value !== undefined && value !== ''){
              value = Number(value)
              if( !isNaN(Number(value)) && value >= 0){ 
                return callback();
              }else{
                return callback( new Error( _this.$t('请输入大于或等于0的数字')) );     
              }
          }else{
            return callback( new Error( _this.$t('common.notNull')) );     
          }              
          
        }

        const SocValidFn = function(rule, value, callback){
          if(value !== undefined && value !== ''){
              value = Number(value)
              if( !isNaN(Number(value)) && value >= 10 && value <= 100){ 
                return callback();
              }else{
                return callback( new Error( _this.$t('必须大于或等于10%')) );     
              }
          }else{
            return callback( new Error( _this.$t('common.notNull')) );     
          }              
          
        }


        return {
          SchedulingMode: [{
            required: true,
            message: '请选择调度模式',
            trigger: 'change'
          }],
          AntiReflux: [{
            required: true,
            message: '请选择防逆流',
            trigger: 'change'
          }],
          FeedGridSettings: [{
            required: true,
            message: '请选择馈入电网设置',
            trigger: 'change'
          }],
          FeedElectricityPrice: [{
            required: this.formData.SchedulingMode == 1,
            validator:PositiveNumberValidFn,
            trigger: 'blur'
          }],
          ElectricityPrice: [{
            required: this.formData.SchedulingMode == 1,
            validator:PositiveNumberValidFn,
            trigger: 'blur'
          }],
          soc: [{
            required: true,
            validator:SocValidFn,
            trigger: 'change'
          }],
          
        }
      }
    },   
    watch:{
      'formData.charingSoc':function(n,o){
        if(n <= this.formData.disCharingSoc) {
          this.$nextTick(()=>{
            this.formData.charingSoc = this.formData.disCharingSoc + 1;
            return this.$baseMessage('充电SOC必须大于放电SOC', 'warning');
          })
          
        }
        
      },
      'formData.disCharingSoc':function(n,o){
        if(n >= this.formData.charingSoc){
          this.$nextTick(()=>{
            this.formData.disCharingSoc = this.formData.charingSoc - 1;
            return this.$baseMessage('充电SOC必须大于放电SOC', 'warning');
          })
         
        }
      }
    },
    created(){
      // 获取调度模式信息(第三步骤已保存数据)
      if(this.plantId !== 0) this.getScheduleMode()
    },
    mounted(){},
    methods:{     
      // 获取调度模式信息(第三步骤已保存数据)
      async getScheduleMode(){
        try {
          let res = await getScheduleMode({
            plantId:this.plantId
          });
          if(res.code !== 200) return;

          let {planType, anti_reverse_enabled, feed_in_enabled, lower_price, upper_price, expected_soc, expected_soc_min} = res.data;
          this.formData.SchedulingMode = planType;
          this.formData.AntiReflux = anti_reverse_enabled;
          this.formData.FeedGridSettings = feed_in_enabled;
          this.formData.FeedElectricityPrice = lower_price;
          this.formData.ElectricityPrice = upper_price;
          this.formData.charingSoc = expected_soc;
          this.formData.disCharingSoc = expected_soc_min;
        } catch (error) {
          
        }
      },
      //根据列表和值，返回对应列表子项的tip
      getTipByListAndValue(list,value){
        let items = list.filter((item)=>{
          return item.value == value
        });
        return items[0].tip
      },
      handlePrev(){
        this.$emit('prevStep',2)
      },     
      async submitForm() {
        return new Promise((resolve, reject) => {
          this.$refs['thirdStepForm'].validate((valid) => {
            if (!valid) return reject();
            let params = {
              planType: this.formData.SchedulingMode,//调度模式0:自动计划；1:手动计划
              // scheduling_enabled:1,//开启调度的状态
              anti_reverse_enabled: this.formData.AntiReflux,//防逆流  0:禁止 1:开启 2:自动
              feed_in_enabled: this.formData.FeedGridSettings,//馈入电网设置;0:允许光伏和电池馈入电网后; 1:仅光伏馈入电网后
              lower_price:this.formData.FeedElectricityPrice,//馈电电价
              upper_price:this.formData.ElectricityPrice,//取电电价
              expected_soc:this.formData.charingSoc,//充电SOC
              expected_soc_min:this.formData.disCharingSoc,//放电SOC
            };
            // TODO 提交表单
            return resolve(params);
          })
        })
       
      },
      resetForm() {
        this.$refs['thirdStepForm'].resetFields()
      },    
      //充电滑条滑动事件
      charingSocChange(val){
        if(this.formData.charingSoc >= this.formData.disCharingSoc) this.formData.charingSoc = this.formData.disCharingSoc - 1;
        console.log(this.formData.charingSoc ,this.formData.disCharingSoc,"aaa重置",val)
      },
      //充电滑条滑动事件
      disCharingSocChange(val){
        if(this.formData.charingSoc >= this.formData.disCharingSoc) this.formData.disCharingSoc = this.formData.charingSoc + 1;
        console.log(this.formData.charingSoc ,this.formData.disCharingSoc,"sss重置222",val)
      },
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
</style>