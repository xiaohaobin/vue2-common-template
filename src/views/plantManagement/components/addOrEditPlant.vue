<template>
  <div id="addOrEditPlant" v-loading="loading" :element-loading-text="$t('yaIZJLFI_GMxYVklq_WZGlu')">

    <el-form ref="plantForm" :model="formData" :rules="rules" size="small" :label-width="'auto'"
      label-position="top">
      
      <diy-small-title :mainTitle="$t('efOhhuix_FjAibyjm_KFtmQ')" class="mb-20"></diy-small-title>
      <!-- 安装信息 sss -->
      <el-row>
        <el-col :span="7" :offset="3">
          <el-row>
            <el-form-item :label="$t('uJHuTWuS_lPelGPmk_jvuuQ')" prop="plantName">
              <el-input v-model="formData.plantName" :placeholder="$t('yFtxlZWI_SKdAyPgo_WrsjO')" :maxlength="100" clearable
                :style="{width: '80%'}"></el-input>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row>
            <el-form-item :label="$t('data_construction_n_ser')" prop="creatDate">
              <el-date-picker v-model="formData.creatDate" format="yyyy-MM-dd" value-format="yyyy-MM-dd"
                :style="{width: '80%'}" :placeholder="$t('FPiJXYOH_SsMKXAqw_umUqK')" clearable :picker-options="pickerOptions"></el-date-picker>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row>
            <el-form-item :label="$t('pv_capacity')" prop="nominalPower">
              <el-input v-model="formData.nominalPower" :placeholder="$t('pv_capacity')" clearable :style="{width: '80%'}">
                <template slot="append">kWp</template>
              </el-input>
            </el-form-item>
          </el-row>
        </el-col>
        
      </el-row>

      <el-row>
        <el-col :span="7" :offset="3">
          <el-row>
            <el-form-item :label="$t('kAiMLMaK_vtFlHivn_ggFcR')" prop="designCompany">
              <el-input v-model="formData.designCompany" :placeholder="$t('kAiMLMaK_vtFlHivn_ggFcR')" clearable :style="{width: '80%'}">
              </el-input>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row>
            <el-form-item :label="$t('SVQghgYd_JzruiWYN_zUjqa')" prop="plantType">
              <el-select v-model="formData.plantType" :placeholder="$t('VtJjfzCC_aGKjBOgn_uwsFb')" clearable :style="{width: '80%'}">
                <el-option v-for="(item, index) in plantTypeOptions" :key="index" :label="item.label"
                  :value="item.value" :disabled="item.disabled"></el-option>
              </el-select>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row>
            <el-form-item :label="$t('dhgnZXON_UIEFVAwj_hYLTI')" prop="tempType">
              <el-radio-group v-model="formData.tempType" size="medium">
                <el-radio v-for="(item, index) in tempOptions" :key="index" :label="item.value"
                  :disabled="item.disabled">{{item.label}}</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-row>
        </el-col>
      </el-row>
      <!-- 安装信息 eee -->

      <diy-small-title :mainTitle="$t('veLXiODU_mbTXewWL_RprKJ')" class="mb-20"></diy-small-title>
      <!-- 地理信息 sss -->
      <el-row>
        <el-col :span="7" :offset="3">
          <el-row>
            <el-form-item :label="$t('country_n_ser')" prop="country">
              <el-select v-model="formData.country" :placeholder="$t('nSbVIzbC_CfkwLyWp_cUiSM')"  :style="{width: '80%'}" @change="countryChange" filterable >
                <el-option v-for="(item, index) in countryOptions" :key="index" :label="item.label"
                  :value="item.value" :disabled="item.disabled"></el-option>
              </el-select>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row>
            <el-form-item :label="$t('city_n_ser')" prop="city">              
              <xhb-el-autocomplete :list="cityOptions" :placeholder="$t('aIAORmVb_NaXwSPaz_gusDK')"  v-model="formData.city" :key="cityAutocompleteKey" 
              v-if="formData.country === 'China'" :comStyle="{width: '80%'}"
              @handleSelect="handleSelectFn"
              ref="cityAutocompleteDOM" :canQueryLength="1"></xhb-el-autocomplete>
              <el-input v-model="formData.city" :placeholder="$t('aIAORmVb_NaXwSPaz_gusDK')" clearable :style="{width: '100%'}" v-else></el-input>
              <!-- <el-input v-model="formData.city" placeholder="请输入城市" clearable :style="{width: '100%'}" ></el-input> -->
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row>
            <el-form-item :label="$t('detail_address')" prop="plantAddress">
              <el-input v-model="formData.plantAddress" :placeholder="$t('GBAynmcP_wSWlnBHR_wXsEf')" clearable :style="{width: '100%'}" id="plantAddress" @change="plantAddressChange" ref="plantAddressDOM">
              </el-input>
            </el-form-item>
          </el-row>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="7" :offset="3">
          <el-row>
            <el-form-item :label="$t('time_zone')" prop="timezone">
              <el-select v-model="formData.timezone" :placeholder="$t('GJxoOZjm_KLyRrkFX_rnnrP')" clearable :style="{width: '80%'}">
                <el-option v-for="(item, index) in timezoneOptions" :key="index" :label="item.label"
                  :value="item.value" :disabled="item.disabled"></el-option>
              </el-select>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row>
            <el-form-item :label="$t('longitude')" prop="lng">
              <el-input-number v-model="formData.lng" :placeholder="$t('longitude')" :controls="false" @change="lngChangeHandle" :style="{width: '80%'}"></el-input-number>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row>
            <el-form-item :label="$t('latitude')" prop="lat">
              <el-input-number v-model="formData.lat" :placeholder="$t('latitude')" :controls="false" @change="latChangeHandle" :style="{width: '80%'}"></el-input-number>
            </el-form-item>
          </el-row>
        </el-col>
      </el-row>   
       <!-- 地理信息 eee -->  


       <diy-small-title :mainTitle="$t('plant_picture')" class="mb-20"></diy-small-title>

      <el-row>
        <el-col :span="21" :offset="3">
          <el-row>
            <el-form-item :label="$t('plant_picture')" prop="plantImg">
              <diy-upload-image :fieldName="'plantImg'" :activeUrl="plantImgAction" :autoUpload="true" @change="uploadImageChange" @delete="uploadImageDelete"
              :initPreviewImg="this.formData.plantImg ? [this.formData.plantImg] : []" ref="diyUploadImageDOM_1" :key="diyUploadImageKEY_1"
              @uploadInitImageChange="uploadInitImageChange"
              :data="{prefix:'plantImg'}"
              @httpRequestSuccess="httpRequestSuccess"
              @error="uploadImageError"
              ></diy-upload-image>
              
            </el-form-item>
          </el-row>
        </el-col>
      </el-row>


      <diy-small-title :mainTitle="$t('LHZvGQaz_eqGjdRVF_dApqN')" class="mb-20"></diy-small-title>
      <!-- 安装地图 sss -->
      <el-row>
        <el-col :span="21" :offset="3">
          <el-row>
            <el-form-item :label="$t('aGewsHFC_XRzZnxnP_gPafw')" prop="installMap">
              <diy-upload-image :fieldName="'installMap'" :activeUrl="plantImgAction" :autoUpload="true" @change="uploadImageChange" @delete="uploadImageDelete"              
              :initPreviewImg="this.formData.installMap ? [this.formData.installMap] : []" ref="diyUploadImageDOM_2" :key="diyUploadImageKEY_2"
              @uploadInitImageChange="uploadInitImageChange"
              :data="{prefix:'installMap'}"
              @httpRequestSuccess="httpRequestSuccess"
              @error="uploadImageError"
              ></diy-upload-image>
            </el-form-item>
          </el-row>
        </el-col>
      </el-row>

      <el-row>
        <div id="plantMap" v-show="isChina"></div>
        <div id="plantMap2" v-show="!isChina"></div>
      </el-row>
      <!-- 安装地图 eee -->

      
      <diy-small-title :mainTitle="$t('BuDaFtIS_hPWRKAOG_EnSKd')" class="mb-20 mt-15" :subTitle="$t('cfVJSQrd_MvuTszht_vQrzS')"></diy-small-title>
      <!-- 收益公式 sss -->
      <el-row>
        <el-col :span="7" :offset="3">
          <el-row class="w-80">
            <el-col :span="14">
              <el-form-item :label="$t('feed_in_tariff')" prop="formulaMoney">
                <el-input v-model="formData.formulaMoney" :placeholder="$t('tnnwdvEh_zQnglsrC_cPXFI')" :style="{width: '95%'}">
                </el-input>
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item  :label="'  '">
                <span slot="label" style="visibility: hidden;"> {{ $t('ZJQnbDIh_iolsTRmv_CqyhP') }} </span>
                <el-select v-model="formData.moneyUnit" :placeholder="$t('select_hint')" :style="{width: '100%'}" filterable>
                  <el-option v-for="(item, index) in moneyUnitOptions" :key="index" :label="item.key + '(' + item.symbol + ')'"
                    :value="item.key" :disabled="item.disabled"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row class="w-80">
            <el-form-item :label="$t('tnnRcViv_BsKqLIcu_BIaDN')" prop="formulaCoal">
              <el-input-number v-model="formData.formulaCoal" :placeholder="$t('tnnRcViv_BsKqLIcu_BIaDN')" :controls="false" :style="{width: '100%'}">
              </el-input-number>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row class="w-80">
            <el-form-item :label="$t('RirfFodK_dWVbWJWp_orTXt')" prop="formulaCo2">
              <el-input-number v-model="formData.formulaCo2" :placeholder="$t('RirfFodK_dWVbWJWp_orTXt')" :controls="false"  :style="{width: '100%'}">
              </el-input-number>
            </el-form-item>
          </el-row>
        </el-col>        
      </el-row>

      <el-row>
        <el-col :span="7" :offset="3">
          <el-row class="w-80">
            <el-form-item :label="$t('VGIffbtG_OkSzvEiH_Gsieq')" prop="formulaTree">
              <el-input-number v-model="formData.formulaTree" :placeholder="$t('VGIffbtG_OkSzvEiH_Gsieq')" :controls="false"  :style="{width: '100%'}">
              </el-input-number>
            </el-form-item>
          </el-row>
        </el-col>

        <el-col :span="7">
          <el-row class="w-80">
            <el-form-item :label="$t('aBdIyWsY_djRdVsoC_DdniU')" prop="fixedPowerPrice">
              <el-input-number v-model="formData.fixedPowerPrice" :placeholder="$t('aBdIyWsY_djRdVsoC_DdniU')" :controls="false"  :style="{width: '100%'}">
              </el-input-number>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row class="w-80">
            <el-form-item :label="$t('uGwpJeIp_nuuyGKdZ_TAMQG')" prop="peakPeriodPrice">
              <el-input-number v-model="formData.peakPeriodPrice" :placeholder="$t('uGwpJeIp_nuuyGKdZ_TAMQG')" :controls="false"  :style="{width: '100%'}">
              </el-input-number>
            </el-form-item>
          </el-row>
        </el-col>       
      </el-row>

      <el-row>
        <el-col :span="7" :offset="3">
          <el-row class="w-80">
            <el-form-item :label="$t('nmNdJoYY_jMXvoMfM_DOKhx')" prop="flatPeriodPrice">
              <el-input-number v-model="formData.flatPeriodPrice" :placeholder="$t('nmNdJoYY_jMXvoMfM_DOKhx')" :controls="false"  :style="{width: '100%'}">
              </el-input-number>
            </el-form-item>
          </el-row>
        </el-col>
        <el-col :span="7">
          <el-row class="w-80">
            <el-form-item :label="$t('ctGRsstx_mVMkDdut_HAkCJ')" prop="valleyPeriodPrice">
              <el-input-number v-model="formData.valleyPeriodPrice" :placeholder="$t('ctGRsstx_mVMkDdut_HAkCJ')" :controls="false"  :style="{width: '100%'}">
              </el-input-number>
            </el-form-item>
          </el-row>
        </el-col>
      </el-row>

      <!-- 收益公式 eee -->

      <!-- <el-form-item size="small">
        <el-button type="primary" @click="submitForm">提交</el-button>
        <el-button @click="resetForm">重置</el-button>
      </el-form-item> -->
    </el-form>

  </div>
</template>

<script>
  import  countryData from '@/utils/country.js'
  import XHBMap from '@/utils/xhbGRTMap.js'
  import {isChineseForOSSSystem, getLanguage, isNumber} from '@/utils/index'
  import xhbElAutocomplete from '@/views/plantManagement/components/xhbElAutocomplete'
  import diyUploadImage from '@/components/common/diyUploadImage.vue'
  import diySmallTitle from '@/components/common/diySmallTitle'
  import {createOrEditPlant} from '@/api/plant'
  import {resetDataType} from '@/utils/index'

  export default {
    // name:"",
    data(){
      return {
        loading:true,
        diyUploadImageKEY_1:+new Date() + '_p',
        diyUploadImageKEY_2:+new Date() + '_i',
        formData: {
          plantName: '',
          creatDate: null,
          nominalPower: undefined,
          designCompany: undefined,
          plantType: 0,
          tempType: 0,
          country: "China",
          city: undefined,
          plantAddress: undefined,
          timezone: 8,
          lng: undefined,
          lat: undefined,
          plantImg: null,
          // plantImg:'https://cdn.growatt.com/plantimg/admin/waves.jpg',
          installMap: null,
          formulaMoney: 0,
          moneyUnit: "RMB",
          formulaCoal: 0.4,
          formulaCo2: 0.997,
          formulaTree: 0.055,
          fixedPowerPrice: 0.055,
          peakPeriodPrice: 1.3,
          flatPeriodPrice: 1.1,
          valleyPeriodPrice: 1,
        },
        rules: {
          plantName: [{
            required: true,
            message: this.$t('yFtxlZWI_SKdAyPgo_WrsjO'),//'请输入电站名',
            trigger: 'blur'
          }],
          creatDate: [{
            required: true,
            message: this.$t('FPiJXYOH_SsMKXAqw_umUqK'),//'请选择安装日期',
            trigger: 'change'
          }],
          nominalPower: [{
            pattern: /^\d+(\.\d+)?$/,
            message: this.$t('rxgXwzoR_foxsEWss_CNuoW'),
            trigger: 'blur'
          }],
          designCompany: [],
          plantType: [],
          tempType: [],
          country: [{
            required: true,
            message: this.$t('nSbVIzbC_CfkwLyWp_cUiSM'),//'请选择国家',
            trigger: 'change'
          }],
          city: [],
          plantAddress: [],
          timezone: [{
            required: true,
            message: this.$t('GJxoOZjm_KLyRrkFX_rnnrP'),//'请选择时区',
            trigger: 'change'
          }],
          lng: [],
          lat: [],
          formulaMoney: [{
            required: true,
            message: this.$t('tnnwdvEh_zQnglsrC_cPXFI'),//'请输入上网电价',
            trigger: 'blur'
          }, {
            pattern: /^\d+(\.\d+)?$/,
            message: this.$t('rxgXwzoR_foxsEWss_CNuoW'),
            trigger: 'blur'
          }],
          moneyUnit: [{
            required: true,
            message: this.$t('select_hint'),
            trigger: 'change'
          }],
          formulaCoal: [],
          formulaCo2: [],
          formulaTree: [],
          fixedPowerPrice: [],
          peakPeriodPrice: [],
          flatPeriodPrice: [],
          valleyPeriodPrice: [],
        },
        accessToken:{},        
        plantImgAction: 'http://183.62.216.35:8081/ShineOSS/common/upload',
        plantTypeOptions: [{
          "label": this.$t('CQlHMVWx_BQUdbFPV_vfBMO'),//"户用电站",
          "value": 0
        }, {
          "label": this.$t('UBfOrnDS_zdTaDIsR_ORLfh'),//"工商业电站",
          "value": 1
        }, {
          "label": this.$t('oujazGYA_THHijlRc_rapDU'),//"扶贫电站",
          "value": 2
        }],
        tempOptions: [{
          "label": this.$t('SFaCmvXk_BKhSkCNE_uGrlh'),//"摄氏度(℃)",
          "value": 0
        }, {
          "label": this.$t('uHAJpoAx_LPlvJuuq_rBSbm'),//"华氏度(℉)",
          "value": 1
        }],        
        timezoneOptions: countryData.timeZone,
        moneyUnitOptions: countryData.moneyUnites,
        countryOptions:[],
        pickerOptions: {
          disabledDate(time) {
            return time.getTime() > Date.now();
          },
        },
        cityOptions:[
        ],
        cityAutocompleteKey:+new Date(),
        mapConfig:{//初始化配置地图经纬度
          lat: 22.581783,
          lng: 113.962135,
        },
        isChina:true,
        gaodeMap:null,
        googleMap:null,
        delInstallMap:0,//删除安装地图标识，【编辑模式下，原本有安装地图的，改为没有安装地图，则传1，其他情况统统传0】，表单提交的时候一并提交
        isEditModeAndHasInstallMap:false,//编辑模式下是否有安装地图
      }
    },
    components:{
      xhbElAutocomplete,
      diyUploadImage,
      diySmallTitle
    },
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    inject: ['superParams'],//父组件提供参数
    props:{
      plantInfo:{
        type:Object,
        default(){
          return {
          }
        }
      }
    }, 
    // computed:{},   
    watch:{
      "$i18n.locale": function () {
        
           //初始化国际化data中静态变量
          //  this.cardListBoxKey = +new Date();
          this.$nextTick(()=>{
              this.countryOptionsReset();
              this.$refs['plantForm'].fields.forEach(item => {
                if(item.validateState === 'error'){
                    this.$refs['plantForm'].validateField(item.prop)
                }
              });

              // 初始化地图
              this.initAllMap(true)
              
          })
      },
      cityOptions(n,o){
          this.$nextTick(() => {
              this.cityAutocompleteKey = +new Date();
          })
      },
    },
    created(){
      this.isEditModeAndHasInstallMap = (this.plantInfo.id && this.plantInfo.installMap && this.plantInfo.installMap.length) ? true : false;
      this.formData = {...this.formData,...this.plantInfo};

      // let testPlantImg = {plantImg:'https://cdn.growatt.com/plantimg/admin/waves.jpg'}
      // this.formData = {...this.formData, ...testPlantImg};

      console.log("初始化加载地图", this.formData)
      this.countryOptionsReset();    
      
      //获取城市自动完成数据建议表
      this.cityOptions = this.getCityAutoCompleteList();

      
    },
    mounted(){
      this.$nextTick(()=>{
        // 初始化地图
        this.initAllMap()        
      });

      //监听电站新增弹层的关闭
      this.$baseEventBus.$on('closeAddOrEditPlantDialog',()=>{
          console.log('关闭弹层');
          this.$refs.diyUploadImageDOM_1 && this.$refs.diyUploadImageDOM_1.clearImg();          
          this.$refs.diyUploadImageDOM_2 && this.$refs.diyUploadImageDOM_2.clearImg();
          this.$nextTick(()=>{
            this.diyUploadImageKEY_1 = (+new Date() + '_plantImg');
            this.diyUploadImageKEY_2 = (+new Date() + '_installMap');
          })
      });

      this.$baseEventBus.$on('openAddOrEditPlantDialog',()=>{
        console.log('打开弹层');
        this.$nextTick(()=>{
          this.diyUploadImageKEY_1 = (+new Date() + '_plantImg');
          this.diyUploadImageKEY_2 = (+new Date() + '_installMap');
        })
      })        
    },
    methods:{
      //添加编辑电站提交
      async createOrEditPlant(){
        for(let key in this.formData){
          if(key === 'plantFrominfo') delete this.formData[key]
          if(this.formData[key] === null ) this.formData[key] = '';
          if(this.formData[key] === undefined) this.formData[key] = '';
        }
        if(this.isEditModeAndHasInstallMap && this.formData.installMap == '') this.delInstallMap = 1;//表示是否删除安装地图
        //数据库组件总功率单位为W，所以要* 1000
        this.formData.nominalPower = this.formData.nominalPower * 1000;

        let res = await createOrEditPlant( resetDataType({...this.formData, ...{delInstallMap:this.delInstallMap}},"formData" ));
        this.$emit('createOrEditPlantSucc',res)
      },
      submitForm() {
        this.$refs['plantForm'].validate(valid => {
          if (!valid) return;
         // console.log(this.formData)
          // TODO 提交表单
          this.createOrEditPlant()
        })
      },
      resetForm() {
        this.$refs['plantForm'].resetFields();
        this.formData = {
          plantName: '',
          creatDate: null,
          nominalPower: undefined,
          designCompany: undefined,
          plantType: 0,
          tempType: 0,
          country: "China",
          city: undefined,
          plantAddress: undefined,
          timezone: 8,
          lng: undefined,
          lat: undefined,
          plantImg: null,
          installMap: null,
          formulaMoney: 0,
          moneyUnit: "RMB",
          formulaCoal: 0.4,
          formulaCo2: 0.997,
          formulaTree: 0.055,
          fixedPowerPrice: 0.055,
          peakPeriodPrice: 1.3,
          flatPeriodPrice: 1.1,
          valleyPeriodPrice: 1,
        }
      },
      //自定义上传图片组件成功上传回调
      httpRequestSuccess(response){
        // if(response.url) this.formData[response.fieldName] = response.url;
        if(response.fileName) this.formData[response.fieldName] = response.fileName;
      },
      //自定义上传图片组件失败上传回调
      uploadImageError(err, file, fileList){
        this.$baseMessage(this.$t('PxyoCIKz_OntWQBYC_mIpIf'), "error");//"图片上传失败"
      },
      //自定义上传图变化
      uploadImageChange(res){
        // this.formData[res.fieldName] = res.files[0].raw;
      },
      uploadInitImageChange(res){
        // this.formData[res.fieldName] = res.files[0].raw;
        this.formData[res.fieldName] = res.firstFileName;//后端需要图片名
      },
      //删除图片回调
      uploadImageDelete(res){
        this.formData[res.fieldName] = null;
      },
      //重新设置国家列表数据
      countryOptionsReset(){
        let list = [];
        let countryList = countryData.countrysCN;
        const countryOptionByLang = {
          "cn": countryData.countrysCN,
          "hk": countryData.countrysHK,
        };
        const lang = getLanguage();
        if(lang){         
          if(countryOptionByLang[lang]){//中国
            countryList = countryOptionByLang[lang]
            this.isChina = true;
          }else{//非中国
            countryList = countryData.countrys
            this.isChina = false;
          }
         
        }else{
          if(isChineseForOSSSystem()){//中国
            this.isChina = countryData.countrysCN
            this.isChina = true;
          }else{//非中国
            countryList = countryData.countrys
            this.isChina = false;
          }
         
        }

        countryData.countrys.forEach((item,index)=>{
          list.push({ label: countryList[index], value: item });
        });

        this.countryOptions = list;
      },
      //国家切换
      countryChange(){
        if(this.formData.country){
          if(countryData.countryMap[this.formData.country]) this.formData.timezone = countryData.countryMap[this.formData.country];
          if(countryData.cityPositon[this.formData.country]){
            this.formData.lng = countryData.cityPositon[this.formData.country].lng;
            this.formData.lat = countryData.cityPositon[this.formData.country].lat;

            //地图修改信息
            this.resetMapInfo();
          }
        } 
      },
      //获取城市自动完成数据建议表
      getCityAutoCompleteList(){
        let cityOptions = countryData.chinaCityData;
        cityOptions.forEach((item)=>{
          item.label = item.city;
          item.value = item.city;
        });
        return cityOptions
      },
      //自动完成建议表组件select事件；中国城市切换
      handleSelectFn(item){
        //// console.log(item,"自动完成建议表组件select事件")
        this.formData.lat = item.lat *1;
        this.formData.lng = item.lng *1;

        //地图修改信息
        this.resetMapInfo();
      },
      latChangeHandle(n,o){
        if(n !== o) this.resetMapInfo();
        
      },
      lngChangeHandle(n,o){
        if(n !== o) this.resetMapInfo();
      },
      //电站地址详细信息改变
      plantAddressChange(){
        let isChina = isChineseForOSSSystem();
        if(isChina){
          if(this.gaodeMap ) this.gaodeMap.getInfoByAddress(this.formData.plantAddress,(res)=>{
            if(res.info == "OK") {
              this.formData.city = res.geocodes[0].addressComponent.city;
              this.formData.lat = res.geocodes[0].location.lat;
              this.formData.lng = res.geocodes[0].location.lng;
            }
            
          })
        }else{
          if(this.googleMap ) this.googleMap.getInfoByAddress(this.formData.plantAddress,(res)=>{
            setTimeout(()=>{
              this.formData.city = this.googleMap.city;
              this.formData.lat = this.googleMap.lat;
              this.formData.lng = this.googleMap.lng;
              this.formData.country = this.googleMap.country;
            },500)
          });
        }

      },
      //地图修改信息
      resetMapInfo(){
       // console.log('需要更改地图信息',{lat: this.formData.lat, lng: this.formData.lng});        

        this.$nextTick(()=>{
            if(this.isChina){
              let lat = this.formData.lat || this.gaodeMap.firstLat;
              let lng = this.formData.lng || this.gaodeMap.firstLng;

              this.gaodeMap.getInfoByLatLng(
                {lat, lng},
               async (res)=>{                         
                  await this.gaodeMap.updateMarkerWindow(res.formattedAddress, lat, lng);
                  this.formData.plantAddress = res.formattedAddress;
                  this.formData.city = this.gaodeMap.city;
                  this.cityAutocompleteKey = +new Date() + '_city';
                }
              );
              
            }else{
              let lat = this.formData.lat || this.googleMap.firstLat;
              let lng = this.formData.lng || this.googleMap.firstLng;

              let myCenter = new google.maps.LatLng(lat, lng);
              this.googleMap.getInfoByLatLng(myCenter,(res)=>{                
                this.googleMap.updateMarkerWindow(res.detailsAddress, lat, lng);
                this.formData.plantAddress = res.detailsAddress;
                this.formData.city = res.city;
                this.cityAutocompleteKey = +new Date() + '_city';
                
              });
              
            }
            this.loading = false;
        })
      },
      // 初始化地图
      async initAllMap(isUpdate){
        await this.destroyGoogleMapTodo();

        await XHBMap.getLatLogByLocalhost((p)=>{
           // console.log('获取本地地理位置信息',p)
            let isChina = isChineseForOSSSystem();
            p.lat = this.plantInfo.lat || p.lat;
            p.lng = this.plantInfo.lng || p.lng;

            if(isChina){
              //初始化高德地图
              this.initGaodeMap(p,isUpdate);
            }else{

              //初始化谷歌地图
              this.initGoogleMap(p,isUpdate);
            }

            // 10秒后还没出现地图提示
            window.mapTimer = setTimeout(()=>{
              if(this.loading){
                this.loading = false;
                this.$baseMessage(this.$t('ZZtdJFCK_HySvBxtz_VkKKJ'),'warning');//'加载缓慢，网络有问题，请检查网络基础配置'
              }
              clearTimeout(window.mapTimer);
            },1000 * 10)
        });

      },
      //初始化高德地图
      initGaodeMap(p){
        // if(this.gaodeMap){
        //   return this.resetMapInfo();
        // }
        let inputBox = this.$refs.plantAddressDOM.$el;
        this.loading = true;
        console.log(p,"高德地图传参")
        this.gaodeMap = new XHBMap.loadGaodeMap({
            lat:p.lat || this.mapConfig.lat,
            lng:p.lng || this.mapConfig.lng,
            idVal:"plantMap",
            isModuleLoad:false,
            // oAddressInput:inputBox.firstChild,
            isStillMarker:false,//主要标注是否静态
            isPlaceSugSearch:false,
            // lang:"en",
            markerDragendEvent:(p)=>{
              //设置地图回调（城市、经纬度，详细地址）
              this.setMapCallback(this.gaodeMap);
            },
            callback:()=>{
              this.gaodeMap.map.on('complete',()=>{
               console.log('高德地图加载完成')
              });
              
             // console.log('gaodeMap',this.gaodeMap);
              //设置地图回调（城市、经纬度，详细地址）
              this.setMapCallback(this.gaodeMap, this.plantInfo);
              this.loading = false;
            }
          });
          
      },
      //初始化谷歌地图
      async initGoogleMap(p,isUpdate){
        this.loading = true;
        let lang = getLanguage();
       // console.log('加载谷歌地图的时候语言',lang)
        if(this.googleMap){
          return this.resetMapInfo();
        }
        this.googleMap = await new XHBMap.loadGoogleMap({
            lat:p.lat || this.mapConfig.lat,
            lng:p.lng || this.mapConfig.lng,
            idVal:"plantMap2",
            isModuleLoad:false,
            // oAddressInput:document.getElementById('plantAddress'),
            isStillMarker:false,//主要标注是否静态
            isPlaceSugSearch:false,
            lang,
            // lang:'en',
            markerDragendEvent:(p)=>{
              //设置地图回调（城市、经纬度，详细地址）
              this.setMapCallback(this.googleMap);
            },
            callback:()=>{
             // console.log('googleMap',this.googleMap);
              //设置地图回调（城市、经纬度，详细地址）
              this.setMapCallback(this.googleMap, this.plantInfo);
              this.loading = false;
            }
          });
          window.googleMap = this.googleMap
      },
      /**
       * 设置地图回调（城市、经纬度，详细地址）
       * @param {Object} mapObj 地图对象
       * @param {Object} plantInfo 已有电站信息
      */
      setMapCallback(mapObj, plantInfo){
        setTimeout(()=>{
            if(plantInfo){
              if(plantInfo.id){//编辑模式
                this.formData.lat = plantInfo.lat || '';
                this.formData.lng = plantInfo.lng || '';
                this.formData.city = plantInfo.city || '';
                this.formData.plantAddress = plantInfo.plantAddress || '';
              }else{
                this.formData.lat = plantInfo.lat || mapObj.lat;
                this.formData.lng = plantInfo.lng || mapObj.lng;
                this.formData.city = plantInfo.city || mapObj.city;
                this.formData.plantAddress = plantInfo.plantAddress || mapObj.detailsAddress;
              }
              
            }else{
              this.formData.lat = mapObj.lat;
              this.formData.lng = mapObj.lng;
              this.formData.city = mapObj.city;
              this.formData.plantAddress = mapObj.detailsAddress;
            }

            this.$nextTick(()=>{
              this.cityAutocompleteKey = +new Date() + '_city';
            })
           
        },500)
      },
      //根据外部电站信息参数，更新地图
      updateMapByPlantInfo(plantInfo){
        // this.formData = {...this.formData,...plantInfo};
        for(let key in this.formData){
          this.formData[key] = (plantInfo && plantInfo[key] !== undefined) ? plantInfo[key] : this.formData[key];
        }
        this.formData.lat = this.formData.lat == '' ? '': Number(this.formData.lat);
        this.formData.lng = this.formData.lng == '' ? '': Number(this.formData.lng);
        if(plantInfo.id) this.formData.id = plantInfo.id;

        this.resetMapInfo();
      },
      //销毁谷歌地图
      destroyGoogleMap(map) {
        // 清除所有覆盖物
        map.data.forEach(function(overlay) {
          overlay.setMap(null);
        });
      
        // 清除地图上的所有标记
        if(map.markers && map.markers.forEach){
          map.markers.forEach(function(marker) {
            marker.setMap(null);
          });
        }      
        // 移除 DOM 容器的引用
        map.set('plantMap2', null);
      
        // 清除地图相关的 DOM 元素
        // if (map.getDiv()) {
        //   map.getDiv().parentNode.removeChild(map.getDiv());
        // }
        const myElement = document.getElementById('plantMap2');
        myElement.removeChild(myElement.firstChild);

        this.googleMap = null;
       // console.log('销毁谷歌地图')
      },
      //执行销毁谷歌地图
      destroyGoogleMapTodo(){
        if(this.googleMap && this.googleMap.map) this.destroyGoogleMap(this.googleMap.map);
      },
      //切换谷歌地图语言
      switchGoogleMapLanguage() {
        // var map = new google.maps.Map(document.getElementById('map'));
        // map.setOptions({language: newLanguage});
        let lang = getLanguage();
        if(this.googleMap.map){
          let list = this.googleMap.languageList.filter((item)=>{
            return item.ServerKey == lang
          });
          this.googleMap.lang = lang;
          this.googleMap.language = list[0].code;
         // console.log(this.googleMap.map,list)
          this.googleMap.map.setOptions({language: list[0].code});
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

  ::v-deep .el-upload__tip {
    line-height: 1.2;
  }
  ::v-deep .el-input-number.is-without-controls{
    .el-input__inner{text-align: left !important;}
  }
  ::v-deep #plantMap,#plantMap2{
    width: 100%;
    height: 250px;
    border: 1px solid #ddd;
    margin-bottom: 10px;
    margin-top: 10px;
  }
  #addOrEditPlant{
    max-height: 71vh;
    overflow: auto;
  }
  
</style>