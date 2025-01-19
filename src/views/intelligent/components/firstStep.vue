<template>
  <div :class="!$isMobile() ? 'flex-center' : '' ">
    <el-form ref="firstStepForm" :model="formData" :rules="rules" size="small" label-width="auto" class="mt-30 mb-30" :label-position="labelPosition">
      <el-form-item :label="$t('gkOgteYa_rJQvJrZR_cAdkr')" prop="plantId">
        <el-select v-model="formData.plantId" placeholder="请选择选择电站" filterable :style="{width: '100%'}" @change="plantSelectChange">
            <el-option v-for="(val, key) in plantIdOptions" :key="key" :label="val.plantName" :value="val.id" filterable></el-option>
        </el-select>
      </el-form-item>

      <el-form-item label="选择设备" prop="deviceSn">
        <el-select v-model="formData.deviceSn" placeholder="请选择选择设备" filterable :style="{width: '100%'}">
          <el-option v-for="(item, index) in deviceSnOptions" :key="index" :label="item.serialNum" :value="item.serialNum"
           ></el-option>
        </el-select>
      </el-form-item>
      
      
    </el-form>
    
  </div>
</template>

<script>
  import {supportScheduleDeviceList, getIntelligentDevice} from '@/api/intelligent'

  export default {
    // name:"",
    data(){
      return{
        labelPosition:this.$isMobile() ? 'top' : 'right',
        formData: {
          plantId: undefined,
          deviceSn: undefined,
          capacity: undefined,
          maxDischaringPower: undefined,
          maxCharingPower: undefined,          
        },
        
        plantIdOptions: [{
          "label": "选项一",
          "value": 1
        }],
        deviceSnOptions: [
          {
              "serialNum": "string1111",
              "deviceType": "tlx",
              "datalogSn": "shineMasterX"
          }
        ],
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
      princeSourceParams:{
        type:Object,
        default(){
          return {}
        }
      },
       // 修改模式下传递的电站id
       plantId:{
        type:Number,
        default:0
      }
    }, 
    computed:{
      rules(){
        const _this = this;
        const PositiveNumberValidFn = function(rule, value, callback){
          let f = rule.field;    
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

        return {
          plantId: [{
            required: true,
            message: '请选择选择电站',
            trigger: 'change'
          }],
          deviceSn: [{
            required: true,
            message: '请选择选择设备',
            trigger: 'change'
          }],
          capacity: [ {
              required: true,
              validator:PositiveNumberValidFn,
              trigger: 'blur'
            }],
          maxDischaringPower: [{
            required: true,
            validator:PositiveNumberValidFn,
            trigger: 'blur'
          }],
          maxCharingPower: [{
            required: true,
            validator:PositiveNumberValidFn,
            trigger: 'blur'
          }],
        }
      },
    },   
    watch:{},
    created(){
      this.initPlantList()
    },
    mounted(){},
    methods:{
      //初始化电站列表，默认值
      initPlantList(){
        this.plantIdOptions = this.$store.getters['common/getPlantList'];
        this.formData.plantId = this.plantIdOptions[0].id;
        if(this.plantId === 0){//添加模式
          this.plantSelectChange()
        }else{//编辑模式
          //回写
          this.getIntelligentDevice()
        }
        
      },
      // 切换电站读取旗下设备信息列表
      async plantSelectChange(){
        this.getSupportScheduleDeviceList();
      },
      // 获取电站下支持智能调度的设备
      async getSupportScheduleDeviceList(deviceSn){
        let res = await supportScheduleDeviceList({plantId: this.formData.plantId});
        this.$emit('plantChange', res.data);
        if(res.data.device){
          this.deviceSnOptions = res.data.device
        }else{
          this.deviceSnOptions = res.data || [];
        }
        // this.deviceSnOptions = res.data.device || [];
        this.formData.deviceSn = deviceSn || (this.deviceSnOptions[0]?.serialNum);
      },
      async submitForm() {
        return new Promise((resolve, reject) => {
          this.$refs['firstStepForm'].validate((valid) => {
            if (!valid) return reject();
            // if(!this.princeSourceParams || !this.princeSourceParams.id){//没有传递电价来源参数无法保存
            //   this.$baseMessage('没有传递电价来源参数无法保存', 'error');
            //   return reject();
            // }
            let items = this.deviceSnOptions.filter((item)=>{
              if(item.serialNum == this.formData.deviceSn){
                return item
              }
            });
            if(items.length === 0){
              return this.$message.error('当前电站下返回的设备列表数据为空，无法获取设备对应的类型字段【deviceType】')
            }
            let params = {
              deviceType: items[0].deviceType
            };
            if(this.princeSourceParams.id) params.princeSourceId = this.princeSourceParams.id;
            // TODO 提交表单
            return resolve( {...this.formData, ...params} );
          })
        })
       
      },
      
      resetForm() {
        this.$refs['firstStepForm'].resetFields()
      },
      nextStep(){
        this.$emit('nextStep', this.formData)
      },
      // 获取电站已添加的调度设备信息
      async getIntelligentDevice(){
        try {
          let res = await getIntelligentDevice({
            plantId:this.plantId
          });
          this.formData.plantId = this.plantId;

          // 切换电站读取旗下设备信息列表
          await this.getSupportScheduleDeviceList(res.data.serialNum)
        } catch (error) {
          
        }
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