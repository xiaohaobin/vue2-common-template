<template>
  <div>
    <div >
      <el-form ref="secondStepForm" :model="formData" :rules="rules" size="small" :label-width="$isMobile() ? 'auto' : '200px'" class="mt-30 " :label-position="labelPosition" >
      <el-form-item label="" prop="priceSource" :class="!$isMobile() ? 'pl-30 pr-30' : ''">
        <span slot="label">
          <span class="mr-5">电价来源</span>
          <el-tooltip popper-class="diy-my-popper"   class="item" effect="light" content="仅英国可选octupus" placement="bottom-start" >
            <a><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
          </el-tooltip>          
        </span>

        <el-select v-model="formData.priceSource" placeholder="请选择电价来源" :style="{width: !$isMobile() ? '80%' : '100%'}" @change="priceSourceChange">
          <el-option v-for="(item, index) in priceSourceOptions" :key="index" :label="item.label"
            :value="item.value" :disabled="item.disabled"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="费率设置"   :class="!$isMobile() ? 'pl-30 pr-30' : 'flex-space-between mobile-rate-setting'" >
        <span slot="label">
          <span :class="formData.rateEnabled ? 'mr-5': '' ">费率设置</span>
          <el-tooltip :popper-class="$isMobile() ? 'diy-my-popper w-90' : 'diy-my-popper'"   class="item" effect="light"  placement="bottom-start" v-if="formData.rateEnabled" >
            <div slot="content" class="pl-5 pr-5" >
              <p>开启后可以调整馈电与取电的电价。</p>
              <p>馈电电价=基准馈电电价+馈电费率，</p>
              <p>取电电价=基准取电电价+取电费率。</p>
              <p>电价来源为自定义时，馈电费率=馈电电价，取电费率=取电电价。</p>
            </div>
            <a><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
          </el-tooltip>          
        </span>

        <el-switch v-model="formData.rateEnabled" ></el-switch>
      </el-form-item>
      <el-form-item :label="$t('country_n_ser')" prop="country" v-if="formData.priceSource == 'nordpool'" :class="!$isMobile() ? 'pl-30 pr-30' : ''">
        <el-select v-model="formData.country" :placeholder="$t('nSbVIzbC_CfkwLyWp_cUiSM')" filterable :style="{width: !$isMobile() ? '80%' : '100%'}" @change="countryChange">
          <el-option v-for="(item, index) in countryOptions" :key="index" :label="item" :value="item"
            ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="地区" prop="area1" v-if="formData.priceSource == 'nordpool'" :class="!$isMobile() ? 'pl-30 pr-30' : ''">
        <el-select v-model="formData.area1" placeholder="请选择地区" filterable :style="{width: !$isMobile() ? '80%' : '100%'}">
          <el-option v-for="(item, index) in area1Options" :key="index" :label="item" :value="item"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="区域" prop="area2" v-if="formData.priceSource == 'octopus'" :class="!$isMobile() ? 'pl-30 pr-30' : ''">
        <el-select v-model="formData.area2" placeholder="请选择区域" filterable :style="{width: !$isMobile() ? '80%' : '100%'}">
          <el-option v-for="(item, index) in area2Options" :key="index" :label="item" :value="item"
            ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="取电电价" prop="getElectricityPrice" v-if="formData.priceSource == 'octopus'" :class="!$isMobile() ? 'pl-30 pr-30' : ''">
        <el-select v-model="formData.getElectricityPrice" placeholder="请选择取电电价" filterable
          :style="{width: !$isMobile() ? '80%' : '100%'}">
          <el-option v-for="(item, index) in getElectricityPriceOptions" :key="index" :label="item"
            :value="item" ></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="馈电电价" prop="sendElectricityPrice" v-if="formData.priceSource == 'octopus'" :class="!$isMobile() ? 'pl-30 pr-30' : ''">
        <el-select v-model="formData.sendElectricityPrice" placeholder="请选择馈电电价" filterable
          :style="{width: !$isMobile() ? '80%' : '100%'}">
          <el-option v-for="(item, index) in sendElectricityPriceOptions" :key="index" :label="item"
            :value="item" ></el-option>
        </el-select>
      </el-form-item>
      <!-- 自定义来源 ss -->
     
      <!-- 自定义来源 ee -->
      
      
    </el-form>

    </div>
    
    <div >
      <el-form ref="secondStepForm2" :model="formData2"  size="small" :label-width="$isMobile() ? 'auto' : '200px'" class="mb-30" :label-position="labelPosition" :class="$isMobile() ? 'no-pr' : ''">
        <!-- 自定义来源 ss -->
        <div v-if="formData.priceSource == 'customize' || formData.rateEnabled">
          <div class="price-custom-form " v-for="(item,index) in formData2.customRateList" :key="index" :class="$isMobile() ? 'pt-10 pb-10 mobile': 'pt-20 pb-20 pl-30 pr-30' ">
            <div class="mb-20 flex-space-between price-custom-form-title" :class=" $isMobile() ? 'mobile' : ''">
              <b class="fs-16">费率{{index+1}}</b>
              <el-link :underline="false" class="fs-16" v-if="formData2.customRateList.length > 1" @click="deleteCustomRate(index)"><i class="el-icon-close"></i></el-link>
            </div>
            <el-form-item :label="'日期'" 
              :rules="{
                required: true, message: '日期不能为空', trigger: 'blur'
              }"
              :prop="'customRateList.' + index + '.date'">
              <el-date-picker type="daterange" v-model="item.date" format="yyyy-MM-dd"
                value-format="yyyy-MM-dd" :style="{width: !$isMobile() ? '80%' : '100%'}" start-placeholder="开始日期" end-placeholder="结束日期"
                :editable="$isMobile() ? false : true" 
                popper-class="intelligent-date-picker"
                :align="$isMobile() ? 'right' : 'left'"
                range-separator="~" clearable></el-date-picker>
            </el-form-item>

            <div v-for="(v,i) in item.timeList" :key="i" class="price-custom-form-time-list-item">
                       

              <el-form-item :label=" $t('SYkZsrBv_pCLbnwLA_EaTfP')+(i+1) " 
                :prop="'customRateList.' + index + '.timeList.' + i + '.time'" 
                :rules="timeRule"
                >              
                  <el-time-picker v-model="v.time" is-range format="HH:mm" value-format="HH:mm" :editable="$isMobile() ? false : true" 
                  :style="{width: !$isMobile() ? '80%' : '100%'}" :start-placeholder="$t('oHJAYsSW_QfRggTmT_VByXP')" :end-placeholder="$t('dHGfvvCL_GSmuZFQs_eSdZK')" range-separator="~" clearable>
                  </el-time-picker> 
                  <el-link :underline="false" class="fs-16 price-custom-form-time-list-item-delete-button" v-if="item.timeList.length > 1" @click="deleteCustomRateTime(index,i)">
                    <svg class="iconpark-icon"><use href="#shanchu-dbdn1dhm"></use></svg>
                  </el-link>     
              </el-form-item>

              <el-form-item label="馈电费率" 
              :prop="'customRateList.' + index + '.timeList.' + i + '.sendElectricityRate'"            
              :rules="[
                { required: true,validator: PositiveNumberValidFn,trigger: 'blur',}
              ]">
              <el-input v-model="v.sendElectricityRate" placeholder="请输入馈电费率" clearable
                :style="{width: !$isMobile() ? '80%' : '100%'}">
                <template slot="append">{{currPlantInfo.unit}}/kWh</template>
              </el-input>
            </el-form-item>
            <el-form-item label="取电费率"
              :prop="'customRateList.' + index + '.timeList.' + i + '.getElectricityRate'"            
              :rules="[
                { required: true,validator: PositiveNumberValidFn,trigger: 'blur',}
              ]"
              >
              <el-input v-model="v.getElectricityRate" placeholder="请输入取电费率" clearable
                :style="{width: !$isMobile() ? '80%' : '100%'}">
                <template slot="append">{{currPlantInfo.unit}}/kWh</template>
              </el-input>
            </el-form-item>


              <el-form-item v-if="i === (item.timeList.length - 1) && item.timeList.length < timeListMaxSize" label="">
                <el-button  @click="addTime(item,i)" type="primary" plain><i class="el-icon-plus mr-5"></i>{{ $t('NJcTecEe_qensRWln_niHjH') }}</el-button>
              </el-form-item>           
                      
            </div>

            <!-- <el-form-item label="馈电费率" 
              :prop="'customRateList.' + index + '.sendElectricityRate'"            
              :rules="[
                { required: true,validator: PositiveNumberValidFn,trigger: 'blur',}
              ]">
              <el-input v-model="item.sendElectricityRate" placeholder="请输入馈电费率" clearable
                :style="{width: !$isMobile() ? '80%' : '100%'}">
                <template slot="append">{{currPlantInfo.unit}}/kWh</template>
              </el-input>
            </el-form-item>
            <el-form-item label="取电费率"
              :prop="'customRateList.' + index + '.getElectricityRate'"            
              :rules="[
                { required: true,validator: PositiveNumberValidFn,trigger: 'blur',}
              ]"
              >
              <el-input v-model="item.getElectricityRate" placeholder="请输入取电费率" clearable
                :style="{width: !$isMobile() ? '80%' : '100%'}">
                <template slot="append">{{currPlantInfo.unit}}/kWh</template>
              </el-input>
            </el-form-item> -->
          </div>
        
          <div class="add-custom-rate-button" v-if="formData2.customRateList.length < rateListMaxSize" @click="addCustomRate">
            添加费率
          </div>
        </div>
      
        <!-- 自定义来源 ee -->
      </el-form>
    </div>
    
   

  </div>
</template>

<script>
  import {getRates} from '@/api/intelligent'
  import {timeStringToTimestamp} from '@/utils/index'

  export default {
    // name:"",
    data(){
      return{
        labelPosition:this.$isMobile() ? 'top' : 'right',
        formData: {
          priceSource: undefined,
          rateEnabled: false,
          country: undefined,
          area1: undefined,
          area2: undefined,
          getElectricityPrice: undefined,
          sendElectricityPrice: undefined,         
        },
        formData2:{
          //自定义费率表
          customRateList:[
            {date: null, timeList: [{startTime:'', endTime:'',time:null, sendElectricityRate: undefined, getElectricityRate: undefined,}], sendElectricityRate: undefined, getElectricityRate: undefined, rId:1},
          ],
        },
        
        rateListMaxSize:12,//自定义费率最大个数12
        timeListMaxSize:12,//自定义时间段最大个数12        
        priceSourceOptions: [{
          "label": "nordpool",
          "value": "nordpool"
        }, {
          "label": "octopus",
          "value": "octopus"
        }, {
          "label": "自定义",
          "value": "customize"/*  */
        }],
        countryOptions: [],
        area1Options: [],
        area2Options: ["Northern Scotland"],
        getElectricityPriceOptions: ["AGILE-BB-23-12-06"],//取电（充电）表
        sendElectricityPriceOptions: ["AGILE-23-12-06"],//馈电（放电）表
        princeSourceParams:this.$store.getters['common/getPrinceSourceParams'],//获取电价来源参数（包含国家、地区、区域）
        priceMapForOctopus:this.$store.getters['common/getPriceMapForOctopus'],//获取octopus来源的取电馈电电价
        currPlantInfo:this.superParams.currPlantInfo,
        UK:'UnitedKingdom',//英国国家标识
      }
    },
    // components:{},
    provide(){//提供给子组件的参数
        return {
            superParams:this
        }
    },
    inject: ['superParams'],//父组件提供参数
    props:{
       // 修改模式下传递的电站id
       plantId:{
        type:Number,
        default:0
      }
    }, 
    computed:{
      rules(){
        let _this = this;
        return {
          priceSource: [{
            required: true,
            message: '请选择电价来源',
            trigger: 'change'
          }],
          country: [{
            required: true,
            message: this.$t('nSbVIzbC_CfkwLyWp_cUiSM'),//'请选择国家',
            trigger: 'change'
          }],
          area1: [{
            required: true,
            message: '请选择地区',
            trigger: 'change'
          }],
          area2: [{
            required: true,
            message: '请选择区域',
            trigger: 'change'
          }],
          getElectricityPrice: [{
            required: true,
            message: '请选择取电电价',
            trigger: 'change'
          }],
          sendElectricityPrice: [{
            required: true,
            message: '请选择馈电电价',
            trigger: 'change'
          }],         
        }
      },
      timeRule(){
        const _this = this;
        const timeValid = function(rule, value, callback){
          if(!value){
              return callback( new Error( _this.$t('common.notNull')) );   
          }else{
            if(value[0] && value[1] && timeStringToTimestamp(value[0]) <= timeStringToTimestamp(value[1])){
              return callback();
            }
            return callback( new Error( _this.$t('开始时间必须小于或等于结束时间')) );        
          }              
          
        }

        return [
            {
              required: true, message: '时间段不能为空', trigger: 'blur'
            },
            {
              required: true,
              validator:timeValid,
              trigger: 'blur'
            },
        ]
      }
    },   
    watch:{
      'formData.priceSource':function(n,o){
        this.$nextTick(()=>{
          if(n == 'octopus' && this.currPlantInfo.country !== this.UK){
            this.$message({
              offset: 60,
              showClose: true,
              message: '当前设备所在电站不是英国，选择的电价来源是octupus。请确认电价来源或电站是否配置正确。',
              type: 'warning',
              dangerouslyUseHTMLString: true,
              duration: 3000,
            })
          }
        })
      }
    },
    created(){
      this.initPriceSource()
      console.info('currPlantInfo',this.superParams.currPlantInfo)
       
    },
    mounted(){
      this.initBaseData()
    },
    methods:{
      //初始化基础数据字典
      async initBaseData(){
        if(JSON.stringify(this.princeSourceParams) == "{}" || JSON.stringify(this.priceMapForOctopus) == "{}"){
           //获取智能调度中电价来源
          this.$store.dispatch('common/getRegionMap').then(()=>{
            this.princeSourceParams = this.$store.getters['common/getPrinceSourceParams'];//获取电价来源参数（包含国家、地区、区域）
          })
          // //获取智能调度中oc取电馈电电价列表
          this.$store.dispatch('common/getPriceMapByOctopus').then(()=>{
            this.priceMapForOctopus = this.$store.getters['common/getPriceMapForOctopus'];//获取octopus来源的取电馈电电价
          })
          
        }
        await this.initBaseData2();
        
      },
      async initBaseData2(){
        //初始化 oc 区域
        this.area2Options = this.princeSourceParams.ocRegion;     

        this.formData.area2 = this.area2Options[0];

        // 取电(充电)电价列表
        this.getElectricityPriceOptions = this.priceMapForOctopus['package_charge_rate'];
        this.formData.getElectricityPrice = this.getElectricityPriceOptions[0];

        // 馈电电(放电)电价列表
        this.sendElectricityPriceOptions = this.priceMapForOctopus['package_discharge_rate'];
        this.formData.sendElectricityPrice = this.sendElectricityPriceOptions[0];

        
        //nordpool 国家设置
        this.countryOptions = Object.keys(this.princeSourceParams.nordPoolRegion);
        this.formData.country = this.countryOptions[0];
        this.setArea1();
        // 获取税费信息(第二步骤已保存数据)
       if(this.plantId !== 0) {
        await this.getRates()
       }
      },
      //设置国家底下的地区
      setArea1(){
        //设置国家下面的地区
        let area1List = this.princeSourceParams.nordPoolRegion[this.formData.country];
        this.area1Options = area1List;
        this.formData.area1 = this.area1Options[0];
      },
      countryChange(){
        this.setArea1();
      },
      //初始化数据来源
      initPriceSource(){
        this.formData.priceSource = this.priceSourceOptions[0].value
      },    
      async submitForm() {
        return new Promise((resolve, reject) => {  
          let sourceList = ['nordpool','octopus'];  
          let notCustom = sourceList.includes(this.formData.priceSource);//非自定义
          let formKey = this.formData.rateEnabled ? 'secondStepForm2' : 'secondStepForm';
          this.$refs[formKey].validate((valid) => {
            if (!valid) return reject();

            let params = {
              pricingCategory:{
                source: this.formData.priceSource,//电价来源
              },
              enabled: this.formData.rateEnabled ? 1 : 0,
            };
            
            
            if(notCustom){//非自定义
              params.pricingCategory ={
                source: this.formData.priceSource,//电价来源
                package_discharge_rate: this.formData.priceSource == 'nordpool' ? null : this.formData.sendElectricityPrice,//放电=》馈电
                package_charge_rate: this.formData.priceSource == 'nordpool' ? null : this.formData.getElectricityPrice,//充电=》取电
                region: this.formData.priceSource == 'nordpool' ? this.formData.country : this.formData.area2,//nordpool:国家；octopus:区域
                region_abbreviation:this.formData.priceSource == 'nordpool' ? this.formData.area1 : undefined,//地区（电价来源为nordpool时才有）
              };
              //需求变更，非自定义也可以设置费率
              if(this.formData.rateEnabled) params.rates = this.getCustomRateParams();//
            }else{
              params.rates = this.getCustomRateParams();
            }
            return resolve(params)
            // TODO 提交表单
            // return resolve({...this.formData, ...this.formData2});
          });

        })
       
      },
      //获取自定义电价来源需要提交给后端的数据
      getCustomRateParams(){
        let rate = [];
       
        this.formData2.customRateList.forEach((item,index) => {
          rate.push({
            startDate:item.date[0],
            endDate:item.date[1],
            // dischargeRate:item.sendElectricityRate,//馈电费率(放电)
            // chargeRate:item.getElectricityRate,//取电费率(充电)
            rateItem:getTimeMap(item.timeList,item)
          })
        });
        
        return rate;

        //根据时间表，返回时间map表数组
        function getTimeMap(timeList,parentItem){
          let timeMap = [];
          timeList.forEach(item => {
            timeMap.push({
              startTime:item.time[0],
              endTime:item.time[1],
              dischargeRate:item.sendElectricityRate,//馈电费率(放电)
              chargeRate:item.getElectricityRate,//取电费率(充电)
            })
          });
          return timeMap
        }
      },
      resetForm() {
        this.$refs['secondStepForm'].resetFields()
      },
      nextStep(){
        this.$emit('nextStep', this.formData)
      },
      handlePrev(){
        this.$emit('prevStep',1)
      },
      priceSourceChange(){
        this.formData.rateEnabled = this.formData.priceSource == 'customize';
      },
      //添加时间段
      addTime(item,i){
        // if(item.timeList.length >= this.timeListMaxSize) return this.$baseMessage('最多添加'+ this.timeListMaxSize +'个时间段', 'warning');
        item.timeList.push({startTime:'', endTime:'',time:null, sendElectricityRate: undefined, getElectricityRate: undefined,})
      },
      //添加自定义费率
      addCustomRate(){
        this.formData2.customRateList.push(
          {date: null, timeList: [{startTime:'', endTime:'',time:null, sendElectricityRate: undefined, getElectricityRate: undefined,}], 
          // sendElectricityRate: undefined, getElectricityRate: undefined,
           rId:this.formData2.customRateList.length+1}
        )
      },
      //删除自定义费率
      deleteCustomRate(index){
        this.formData2.customRateList.splice(index,1)
      },
      //删除时间段
      deleteCustomRateTime(index,i){
        this.formData2.customRateList[index].timeList.splice(i,1)
      },
      PositiveNumberValidFn(rule, value, callback){
          let f = rule.field;    
          if(value !== undefined && value !== ''){
              value = Number(value)
              if( !isNaN(Number(value)) && value >= 0){ 
                return callback();
              }else{
                return callback( new Error( this.$t('请输入大于或等于0的数字')) );     
              }
          }else{
            return callback( new Error( this.$t('common.notNull')) );     
          }              
          
      },
      // 获取税费信息(第二步骤已保存数据)
      async getRates(){
        try {
          let res = await getRates({
            plantId:this.plantId
          });
        //  回写数据
          if(res.code !== 200) return;
          let {package_charge_rate, package_discharge_rate, region, region_abbreviation, source} = res.data.pricingCategory;
          this.formData.priceSource = source;
          this.formData.rateEnabled = res.data.enabled == 1 ? true : false;
          /**
           *  回写非自定义费率相关
           * */ 
          if(package_charge_rate) this.formData.getElectricityPrice = package_charge_rate;
          if(package_discharge_rate) this.formData.sendElectricityPrice = package_discharge_rate;
          if(region){
            if(source == 'nordpool'){
              this.formData.country = region
            }else if(source == 'octopus'){
              this.formData.area2 = region
            }
          }
          if(region_abbreviation) this.formData.area1 = region_abbreviation;

          //回写自定义费率
          let customRateList = [];
          res.data.rates.forEach((item,index)=>{
            customRateList.push({
              date:[item['startDate'], item['endDate']],
              rId:index+1,
              // sendElectricityRate: item.rateItem[0].dischargeRate,
              // getElectricityRate: item.rateItem[0].chargeRate,
              timeList: getTimeList(item.rateItem)
            });
          });
          this.formData2.customRateList = customRateList;

          function getTimeList(rateItem){
            let timeList = [];
            rateItem.forEach((item,index)=>{
              timeList.push({
                startTime:'', 
                endTime:'',
                time:[item['startTime'], item['endTime']],
                sendElectricityRate: item.dischargeRate,
                getElectricityRate: item.chargeRate,
              });
            });
            return timeList
          }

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

<style lang="scss" scoped>
// 主题中性色/G-gray-4
.price-custom-form{
  border-radius: 8px;
  background: rgba(216, 216, 216, 0.05);
  border: 1px solid $Gray-4;
  margin-top:20px;
  &.mobile{
    background:none;
    border: none;
    .price-custom-form-time-list-item-delete-button{
      position: absolute;
      top: -130%;
      right: 0%;
      z-index: 100;
    }
  }
  .price-custom-form-title{
    margin-left: -15px;
    margin-right: -15px;
    &.mobile{
      margin: 0;
    }
  }
  .price-custom-form-time-list-item{
    position: relative;
    .price-custom-form-time-list-item-delete-button{
      // position: absolute;
      // z-index: 100;
      // right: -4%;
      // top: 7%;
      margin-left: 10px;
    }
  }
}
.add-custom-rate-button{
  margin-top:20px;
  text-align: center;
  color: $base-color-default;
  border: 1px solid $base-color-default;
  height: 46px;
  line-height: 46px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}
.add-custom-rate-button:hover{
  color:$base-color-white;
  background: $base-color-default;
}
.no-pr{
  padding-right:0 !important;
}
.mobile-rate-setting.el-form-item::before, .mobile-rate-setting.el-form-item::after {
  display: none;
}
</style>