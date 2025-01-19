import Cookies from 'js-cookie'
import DeviceDtcLib from "@/utils/deviceDtcLib"

const DeviceDtcLibFn = new DeviceDtcLib();
const currDeviceDtc = localStorage.getItem('curr-device-dtc')*1;
let dtcItem = DeviceDtcLibFn.getDeviceInfoByDtc(currDeviceDtc);

/**
 * 通用设置主要配置
 * */ 

 const normalSettingMixins2 = {
  //通用设置寄存器，下拉选项类型下拉列表配置
  normalOptions:{
    // 公用使能非使能操作
    commonEnableOptions:[
      {value:1, label: '使能',langKey:'common.makedEable'},
      {value:0, label: '不使能', "labelLangKey": "XnrAYgwL_AcNHNTJy_ncJux",},
    ], 
    on_off_options:[
      {value:0, label: '逆变器关机', "labelLangKey": "DgiTxgzf_mwwftbBI_xoMWZ",},
      {value:1, label: '逆变器开机', "labelLangKey": "MBouHhfJ_kDSWLQZl_mOLOH",},
      {value:2, label: '电池关机', "labelLangKey": "ZocInQGW_pVfSDuwq_OwbKK",},
      {value:3, label: '电池开机', "labelLangKey": "JeTFbKam_TpgpwkBA_cPLNI",},
    ],
    lcd_language_options:[
      {value:0, label: '意大利语', "labelLangKey": "TsqfetbB_KvpWEzhi_CxtnX",},
      {value:1, label: '英语', labelLangKey: "SxRYKthG_OmgEIUgU_Nsghf",},
      {value:2, label: '德语', labelLangKey: "ldJZgUho_OOsybEnf_PaWEN",},
      {value:3, label: '西班牙语', labelLangKey: "NrQWMrSM_QnBhdsQr_TPgao",},
      {value:4, label: '法语', labelLangKey: "mtCwYoYN_WAzXIDKy_uqxnM",},
      {value:5, label: '汉语', labelLangKey: "MaWoGsBz_RULnlHzn_zHWrd",},
      {value:6, label:'波兰语', "labelLangKey": 'CxwwBgmv_pOSWuwzo_lxlkA'},
      {value:7, label:'葡萄牙语', labelLangKey: 'QhGmrUyK_KmeHsmYk_FsFnJ'},
      {value:8, label:'匈牙利语', labelLangKey: 'GawhiAqm_kYMRGUXg_zyTRs'},
    ],
    work_model_options:[
      {value:0, label:'默认模式', labelLangKey: 'OLISuUzp_BztZlsqv_baQyF'},
      {value:1, label:'系统改造', labelLangKey: 'azkvavJm_LlplNcOH_AToNH'},
      {value:2, label:'多机并联', labelLangKey: 'aINlXfVr_lUGbGaUZ_btUyl'},
      {value:3, label:'升级改造简化模式', labelLangKey: 'ColOPVoc_IOcloqeV_CfhbP'},
    ],
    backflow_setting_options:[
      {value:0, label:'不使能防逆流', labelLangKey: 'QZaLGsHz_yQlqAcQr_kmulg'},
      {value:1, label:'使能电表1防逆流', labelLangKey: 'ntGzOMKd_LNATpfHG_uOHBw'},
      {value:2, label:'使能电表2防逆流', labelLangKey: 'NxPsBcTn_SIuFyPgq_bjgEp'},
      {value:3, label:'使能CT防逆流', labelLangKey: 'SwMUhdir_zehvmooo_UUgfH'},
    ],
    power_acquisition_meter_options:[
      {value:0, label: '不使能', "labelLangKey": "XnrAYgwL_AcNHNTJy_ncJux",},
      {value:1, label:'电表', "labelLangKey": "device_meter"},
      {value:3, label:'CT', },
    ],
    offGridVoltageOptions:[
      {value: 0, label: '230V'},
      {value: 1, label: '208V'},
      {value: 2, label: '240V'},
      {value: 3, label: '220V'},
    ],
    offGridFrequencyOptions:[
      {value: 0, label: '50Hz'},
      {value: 1, label: '60Hz'},
    ],
    afci_enable_options:[
      {value: 160, label:'AFCI关', labelLangKey: 'MPdmuwkr_xOoIcDUk_yZBka'},
      {value: 165, label:'AFCI开', labelLangKey: 'QBzAibFK_ugNxHHJa_wFjKq'},
    ],
    afci_check_self_options:[
      {value: 0, label:'不自检', labelLangKey: 'loYjVadP_HywkYiZj_zmwZK'},
      {value: 1, label:'自检', labelLangKey: 'VtyimlzY_eVwhYtTq_uBwFF'},
    ],
    afci_reset_options:[
      {value: 0, label:'不复位', labelLangKey: 'JjRTbIjf_qQOKeAlB_ognBs'},
      {value: 1, label:'复位', labelLangKey: 'SfHDhnCX_wDBzbAnW_RQXas'},
    ],
    country_and_area_options:[
      {value:1, label:'MEA'},
      {value:0, label:'PEA'},
    ],   
    restore_factory_settings_options:[
      {value:1, label:'清除电量信息', labelLangKey: 'euQXviTA_kAqhRcfX_vvMev'},
      {value:2, label:'复位校准参数为10000', labelLangKey: 'qgtfIIvF_dpFDeJIm_qVqLe'},
      // {value:3, label:'清除电量信息并复位校准参数为10000', disabled:true},
    ],     
  },    
     /**
     * 通用设置的寄存器配置 , 配置传递到服务器的id和对应项字段
     * 配置中字段解释
     * label：寄存器中文释义
     * value：寄存器关键key，配置传递到服务器的id和对应项字段
     * formField：寄存器关键key，配置传递到服务器的id和对应项字段
     * notice：tip提示内容，  
     * optionsVar： 下拉框寄存器类型才有的属性，引用变量normalOptions 底下子属性，代表引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
     * setType：标识寄存器设置子模块类别
     * children:有值，标识复合组件，多个寄存器设置项
     * span ：标识el-col 栅格值
*      "min":0,   输入框类型的寄存器才有的属性，最小限制值
      "max":10000,  输入框类型的寄存器才有的属性，最大限制值
      "containMax":true, //输入框类型的寄存器才有的属性，是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true, //输入框类型的寄存器才有的属性，是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true, //输入框类型的寄存器才有的属性，是否要验证
      "unit":"W",   输入框类型的寄存器才有的属性，单位
      "magnification":0.01,  // 输入框类型的寄存器才有的属性 ，倍率
      "componentType":'input',  标识输入框类型的寄存器，'select'标识下拉框组件
      "step":1  步长，按住上下箭头每次增减量
      "precision":0, 进精度，即保留小数位数
     * 
    */
      normalRadioOptions:[
        {
          label:'国家和地区', labelLangKey: 'OXIJSTxD_YnyoucoA_jYsGv',
          "value": "country_and_area",
          "formField":"country_and_area",
          "optionsVar":"country_and_area_options",
          "componentType":'select',
          hide:true,
        },
        {
          label:'设置开关机', labelLangKey: 'kGLNNsaF_qDYphVjT_sqfAM',
          "value": "on_off",
          "formField":"on_off",
          "optionsVar":"on_off_options",
          "componentType":'select',
          defaultValue:1,
        },
        {
          label:'设置时间', labelLangKey: 'vcaWuAwp_yinbLSZg_seMQM',
          "value": "pf_sys_year",
          "formField":"pf_sys_year",
          "componentType":'datetime',
        },           
        {
          label:'能量管理', labelLangKey: 'SmrtXtRe_toTzjoPc_LuOqo',
          "value": "priority_timing",
          "formField":"priority_timing",
        },
        {
          label:'电网优先设置', labelLangKey: 'djGmtdRV_pYCRgswJ_QiPAB',
          "value": "grid_priority",
          "formField":"grid_priority",
          hide:true,
        },
        {
          label:'电池优先设置', labelLangKey: 'juaDHGOB_cBGzteZC_wcftX',
          "value": "battery_priority",
          "formField":"battery_priority",
          hide:true,
        },
        {
          label:'负载优先放电停止', labelLangKey: 'XdmkpoFH_IQgRgPYr_KaTId',
          "value": "load_priority",
          "formField":"load_priority",
          hide:true,
        },
        {
          label:'LCD语言', labelLangKey: 'ZJeyvsOT_GAoWIOpF_YjlUa',
          "value": "lcd_language",
          "formField":"lcd_language",
          "optionsVar":"lcd_language_options",
          "componentType":'select',
          defaultValue:1,
        },
        {
          label:'恢复出厂设置', labelLangKey: 'vQUMdHdl_uuRzvDVS_nnKHa',
          "value": "restore_factory_settings",
          "formField":"restore_factory_settings",
          "optionsVar":"restore_factory_settings_options",
          "componentType":'select',
        },
        {
          label:'工作模式', labelLangKey: 'xLJzmtHQ_zYyVoTvD_UvEkC',
          "value": "work_model",
          "formField":"work_model",
          "optionsVar":"work_model_options",
          "componentType":'select',
        },
        
        {//并离网设置
            "label": "手动离网使能",
            "value": "manual_off_grid_enable",
            "formField":"manual_off_grid_enable",
            "setType":"onGridSetting",//并离网设置的标识
            "optionsVar":'commonEnableOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
          {//并离网设置
            label:'离网使能', labelLangKey: 'OyOJbgxn_iXjfwwPE_ueqjN',
            "value": "off_grid_enable",
            "formField":"off_grid_enable",
            "setType":"onGridSetting",//并离网设置的标识
            "optionsVar":'commonEnableOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
            defaultValue:0,
          },
          {//并离网设置
            label:'离网电压', labelLangKey: 'oIFboIBE_haNexWfM_fqjwg',
            "value": "off_grid_voltage",
            "formField":"off_grid_voltage",
            "setType":"onGridSetting",//并离网设置的标识
            "optionsVar":'offGridVoltageOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
          {//并离网设置
            label:'离网频率', labelLangKey: 'kcRZZcry_UBxriGpm_EPUiE',
            "value": "off_grid_frequency",
            "formField":"off_grid_frequency",
            "setType":"onGridSetting",//并离网设置的标识
            "optionsVar":'offGridFrequencyOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
          {//并离网设置
            label:'SYN使能', labelLangKey: 'ygqQFrat_zyMqnIXa_YtpjC',
            "value": "syn",
            "formField":"syn",
            "setType":"onGridSetting",//并离网设置的标识
            "optionsVar":'commonEnableOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
            defaultValue:0,
          },
          {//电池设置
            label:'充电功率', labelLangKey: 'charge_power_rate_n_ser', // "充电功率",
            "value": "charge_power",
            "formField":"charge_power",
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            "magnification":1,//倍率
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
          },
          {//电池设置
           label:'充电停止SOC', labelLangKey: 'LTYqPEfl_TxapeFSN_liRKF',
            "value": "charge_stop_soc",
            "formField":"charge_stop_soc",
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            notice:"MIN TL-XH US:必需大于并网放电停止SOC和离网放电停止SOC",
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
          },
            {//电池设置
           label:'放电功率', labelLangKey: 'discharge_power_rate_n_ser', // "放电功率"
            "value": "discharge_power",
            "formField":"discharge_power",
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            "magnification":1,//倍率
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
          },
          {//电池设置
            label:'放电停止SOC', labelLangKey: 'TXUubjNq_ofVOZaGJ_agRby',
            "value": "discharge_stop_soc",
            "formField":"discharge_stop_soc",
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
            hide:true,//不展示
            
          },
          {//电池设置
            label:'离网放电停止SOC', labelLangKey: 'yorRtqvu_keqGiHbm_boebJ',
            "value": "off_grid_discharge_stop_soc",
            "formField":"off_grid_discharge_stop_soc",
            "min":10,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
          },
          {//电池设置
            label:'并网放电停止SOC', radioSpan: ['cn','hk'].includes( Cookies.get('language') ) ? undefined : 11, "span":11, labelLangKey: 'dSaWZgza_zviCHmjJ_gjxFD',
            "value": "on_grid_discharge_stop_soc",
            "formField":"on_grid_discharge_stop_soc",
            "min":10,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            "notice":"ARO Battery 10%-100%, LG Battery 5%-100%",
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
          },
          {//电池设置
            label:'市电充电', labelLangKey: 'OMiZkeIW_MYAjeRGx_ZKTFU',
            "value": "ac_charge",
            "formField":"ac_charge",
            "setType":"batterySetting",//电池设置的标识
            "optionsVar":'commonEnableOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
            notice:'AC充电使能', noticeLangKey: 'RRJfltiA_SagPfTYp_ZRyaP',
            defaultValue:0,
          },
          {//电池设置
            "label": "最大市电充电功率",
            "value": "city_max_charge_power",
            "formField":"city_max_charge_power",
            "min":0,
            "max":1000000000,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":false,//是否要验证
            "unit":"kW",
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
            precision:2,
            // hide:true,
          },
          {//电池设置
            label:'市电放电功率百分比', labelLangKey: 'nrhdlrgE_doMHoEds_AxzOJ',
            "value": "ac_charge_discharge_power_percentage",
            "formField":"ac_charge_discharge_power_percentage",
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            notice:'AC放电功率百分比等于实际最大放电功率除以系统额定功率。商业储能机将控制AC侧的放电功率百分比不高于设定值。', noticeLangKey: 'ujMfCezf_roNhtrrj_ZxMzl',
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
            hide:true,
          },
          {//电池设置
            label:'市电停止充电SOC', labelLangKey: 'XrohHWwu_ATRYvzCY_XExZz',
            "value": "ac_stop_charge_soc",
            "formField":"ac_stop_charge_soc",
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            notice:'当电池电量达到设定的放电停止SOC时，电池将停止放电。', noticeLangKey: 'RCQLKWgZ_njYmhygy_GPVxG',
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
          },
          {//电池设置
            label:'市电充电截止SOC', labelLangKey: 'GPDbGOhQ_nsREIWDA_jTAsa',
            "value": "city_charge_stop_soc",
            "formField":"city_charge_stop_soc",
            "min":10,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            "setType":"batterySetting",//电池设置的标识
            "componentType":'input',
            hide:true,
          },
           {//削峰填谷设置
            label:'削峰填谷模式使能', radioSpan: ['cn','hk'].includes( Cookies.get('language') ) ? undefined : 11, labelLangKey: 'KDfruaqV_tCYvDzfq_yvATq',
            "value": "xftg_mode_enable",
            "formField":"xftg_mode_enable",
            "setType":"XFTGSetting",//电池设置的标识
            "optionsVar":'commonEnableOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
           {//削峰填谷设置
            label:'取电限制', radioSpan: ['cn','hk'].includes( Cookies.get('language') ) ? undefined : 11, labelLangKey: 'ViahLfJJ_vRznYtSt_brTHR',
            "value": "xftg_power_restriction",
            "formField":"xftg_power_restriction",
            "min":0,
            "max":10000000,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":false,//是否要验证
            "unit":"kW",
            "setType":"XFTGSetting",//电池设置的标识
            "componentType":'input',
            precision:2,
          },
           {//削峰填谷设置
            label:'馈电限制', radioSpan: ['cn','hk'].includes( Cookies.get('language') ) ? undefined : 11, labelLangKey: 'AeRCehFL_BEYjtOzQ_ZCgaA',
            "value": "xftg_feeding_restriction",
            "formField":"xftg_feeding_restriction",
            "min":0,
            "max":10000000,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":false,//是否要验证
            "unit":"kW",
            "setType":"XFTGSetting",//电池设置的标识
            "componentType":'input',
            precision:2,
          },
          {//削峰填谷设置
            label:'削峰填谷SOC使能', radioSpan: ['cn','hk'].includes( Cookies.get('language') ) ? undefined : 11, labelLangKey: 'zHPrFwYG_dimITRDC_sUIPO',
            "value": "xftg_soc_enable",
            "formField":"xftg_soc_enable",
            "setType":"XFTGSetting",//电池设置的标识
            "optionsVar":'commonEnableOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
           {//削峰填谷设置
            label:'削峰填谷预留SOC', radioSpan: ['cn','hk'].includes( Cookies.get('language') ) ? undefined : 11, labelLangKey: 'oJqZwPqx_BdTKBdgv_jgpCJ',
            "value": "xftg_reserve_soc",
            "formField":"xftg_reserve_soc",
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            "setType":"XFTGSetting",//电池设置的标识
            "componentType":'input',
          },
          {//防逆流设置--组合式组件
            label:'单机防逆流使能', labelLangKey: 'OtHBvNMI_lYlBYPve_MBPie',
            "value": "backflow_setting",
            "formField":"backflow_setting",
            "setType":"backflowSetting",//防逆流设置的标识
            "children":[
              {
                "optionsVar":'backflow_setting_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
                "componentType":'select',
                label:'单机防逆流使能', labelLangKey: 'OtHBvNMI_lYlBYPve_MBPie',
                "value": "backflow_setting",
                "formField":"backflow_setting",
                "span":5,
                "internalFormField":'backflow_setting',//内部字段=》表单绑定的值
                defaultValue:0,
              },
              {
                "min":-1000,
                "max":1000,
                "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
                "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
                "verify":true,//是否要验证
                "unit":"%",
                "magnification":0.1,//倍率
                "componentType":'input',
                "value": "backflow_setting",
                "formField":"backflow_setting",
                "span":8,
                "internalFormField":'backflow_setting_percent',//内部字段=》表单绑定的值
              },
            ]
          },
          {//防逆流设置
            label:'防逆流失效功率', labelLangKey: 'RAMlxtZD_FMbRCWam_uCJYo',
            "value": "default_power_percent",
            "formField":"default_power_percent",
            "min":0,
            "max":1000,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "unit":"%",
            notice:'防逆流失效后的默认功率', noticeLangKey: 'QWpzWtWt_zeMeJBwy_sBXXp',
            "setType":"backflowSetting",//
            "componentType":'input',
            "magnification":0.1,//倍率
          },
            {//防逆流设置
            label:'相级控制', labelLangKey: 'oGedgmrH_qiWCVMAg_ELuCc',
            "value": "phase_control",
            "formField":"phase_control",
            "setType":"backflowSetting",//防逆流设置的标识
            "optionsVar":'commonEnableOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
          {//防逆流设置
            label:'功率采集计', labelLangKey: 'CTQceDGP_RnyGWfNi_RRWyU',
            "value": "power_acquisition_meter",
            "formField":"power_acquisition_meter",
            "setType":"backflowSetting",//防逆流设置的标识
            "optionsVar":'power_acquisition_meter_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
          {//AFCI功能设置
            label:'AFCI使能', labelLangKey: 'xsAbDkXE_CVJwvVrD_iupyt',
            "value": "afci_enable",
            "formField":"afci_enable",
            "setType":"AFCISetting",//AFCI设置的标识
            "optionsVar":'afci_enable_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
          {//AFCI功能设置
            label:'AFCI自检', labelLangKey: 'qQzFCMnR_DVNmaecX_RUHDO',
            "value": "afci_check_self",
            "formField":"afci_check_self",
            "setType":"AFCISetting",//AFCI设置的标识
            "optionsVar":'afci_check_self_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
          {//AFCI功能设置
            label:'AFCI复位', labelLangKey: 'efFrELZN_tjFlnNHJ_jPfPo',
            "value": "afci_reset",
            "formField":"afci_reset",
            "setType":"AFCISetting",//AFCI设置的标识
            "optionsVar":'afci_reset_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
          },
          {//AFCI功能设置
            label:'AFCI阈值（低）', labelLangKey: 'cdeUdruH_kySnIPmo_SZzIR',
            "value": "afci_threshold_low",
            "formField":"afci_threshold_low",
            "setType":"AFCISetting",//AFCI设置的标识
            "min":0,
            "max":65000,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "componentType":'input',
            "defaultValue":20000,
            "step":1,
            "precision":0,
          },
          {//AFCI功能设置
            label:'AFCI阈值（中）', labelLangKey: 'BPhrUuwn_kzDTiISI_FzjxF',
            "value": "afci_threshold_middle",
            "formField":"afci_threshold_middle",
            "setType":"AFCISetting",//AFCI设置的标识
            "min":0,
            "max":65000,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "componentType":'input',
            "defaultValue":40000,
            "step":1,
            "precision":0,
          },
            {//AFCI功能设置
            label:'AFCI阈值（高）', labelLangKey: 'FEXnmzvn_dBpJcXmN_EKDqn',
            "value": "afci_threshold_high",
            "formField":"afci_threshold_high",
            "setType":"AFCISetting",//AFCI设置的标识
            "min":0,
            "max":65000,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "componentType":'input',
            "defaultValue":60000,
            "step":1,
            "precision":0,
          },
            {//AFCI功能设置
            label:'最大累计次数', labelLangKey: 'BNwebWbp_mdoHweYn_fxYcZ',
            "value": "max_grand_total_times",
            "formField":"max_grand_total_times",
            "setType":"AFCISetting",//AFCI设置的标识
            "min":0,
            "max":255,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,//是否要验证
            "componentType":'input',
            notice:'FFT值超过阈值的最大累计次数', noticeLangKey: 'mEuHbRJb_YehRvKXa_klExS',
            "defaultValue":40,
            "step":1,
            "precision":0,
          },
      ],
}




/**
 * 高级设置主要配置
 * */ 

 const advancedSettingMixins2 = {
  // 高级设置寄存器，下拉选项类型下拉列表配置
  advancedOptions:{
    // 公用使能非使能操作
    commonEnableOptions:[
     {value:1, label: '使能',langKey:'common.makedEable'},
     {value:0, label: '不使能', "labelLangKey": "XnrAYgwL_AcNHNTJy_ncJux",},
   ], 
   //电网N线不使能
   N_line_disabled_options:[
     {value: 0, label:'接N线', labelLangKey: 'MtMaBTwH_HMpFFuof_xuQxY'},
     {value: 1, label:'不接N线', labelLangKey: 'BnoRHCfo_hhzkadeY_MHSSy'},
   ],
   //PF命令存储
   pv_pf_cmd_memory_state_options:[
     {value:1, label:'存储', labelLangKey: 'yeqhMczV_bTkaSFLi_WiaoZ'},
     {value:0, label:'不存储', labelLangKey: 'evzHXQfA_DZxrbIhj_cjvsc'},
   ],
   pf_model_options:[
    {value:0, label:'PF=1'},
    {value: 1, label:'PF值设置', labelLangKey: 'rtBFaUqZ_XDLHRnIy_xLMrv'},
    {value: 2, label:'默认PF曲线', labelLangKey: 'JJxGsCRX_bVJypckI_qyLKw'},
    {value: 3, label:'用户设定PF曲线', labelLangKey: 'MtlxwlnT_CztLLZGx_yGNDZ'},
    {value: 4, label:'容性-超前', labelLangKey: 'ImYBTAic_lIyfHhMT_BKPoM'},
    {value: 5, label:'感性-滞后', labelLangKey: 'RHiDlSSi_jxkYdPoq_vZVjW'},
    {value: 6, label:'Q(v)模式', labelLangKey: 'QcOLbnrU_wMSVxcVa_yVHOa'},
    {value: 7, label:'正负无功值调节', labelLangKey: 'KFYWgtCg_bRBRgnkx_qCVII'},
    {value: 8, label:'静态容性QV模式', labelLangKey: 'oraSoHXq_BqBTwXJZ_mkYlC'},
    {value: 9, label:'静态感性QV模式', labelLangKey: 'SSAzKifc_ucCOtTDY_YveQz'},
    {value: 10, label:'频率反馈', labelLangKey: 'ShYGCpnh_WPuolRUJ_zLBli'},
    {value: 11, label:'步进注入', labelLangKey: 'GZbSxGyD_mdDBOeZL_Gdnsi'},
   ],
   pv_active_p_save_options:[
     {value: 0, label:'不记忆', labelLangKey: 'MGCCZPRm_nRnpWwdi_HaEHf'},
     {value: 1, label:'记忆', labelLangKey: 'oEJkiYOC_gJQeiAhF_uIEkN'},
   ],
   load_first_control_options:[
     {value: 1, label:'三相总和使能', labelLangKey: 'NYTDgpKt_xkVVvEBH_tgviu'},
     {value: 2, label:'单相使能', labelLangKey: 'hhYESXAT_WrEFyhSH_oEYCw'},
   ]

 },     
  // 高级设置的寄存器配置 , 配置传递到服务器的id和对应项字段
  advancedRadioOptions: [
    {
      label:'自定义PF曲线', labelLangKey: 'QHrjlwjQ_wEHlDLAU_KhTeN',
      "value": "custom_pf_line",
      "formField":"custom_pf_line",
    },
    // pv_pf_cmd_memory_state
    {
      label:'PF命令存储', labelLangKey: 'DWKJwCrz_gDqdqwCC_Bfxls',
      "value": "pv_pf_cmd_memory_state",
      "formField":"pv_pf_cmd_memory_state",
      "optionsVar":'pv_pf_cmd_memory_state_options',
      "componentType":'select',
      defaultValue:0,
    },
    {
      "label": "P(U)使能",
      "value": "pu_enable",
      "formField":"pu_enable",
      "optionsVar":'commonEnableOptions',
      "componentType":'select',
      children:[
        {
          "label": "P(U)曲线",
          "value": "pu_enable",
          "formField":"pu_enable",              
        }
      ]
    },
    {
      "label": "RRCR使能",
      "value": "rrcr_enable",
      "formField":"rrcr_enable",
      "optionsVar":'commonEnableOptions',
      "componentType":'select',
      hide:true,
    },
    {
      label:'电网N线不使能', labelLangKey: 'aAynXgUd_wuRtopJq_FUAMd',
      "value": "N_line_disabled",
      "formField":"N_line_disabled",
      "optionsVar":'N_line_disabled_options',
      "componentType":'select',
      defaultValue:0,
    },
    {//干接点功能
      label:'干接点功能', labelLangKey: 'kiLHMyBY_hdXpqLKp_GeiyK',
      "value": "dry_contact_function",
      "formField":"dry_contact_function",
      "optionsVar":'commonEnableOptions',
      "componentType":'select',
      defaultValue:0,
    },
    {//干接点功能
      label:'干接点开通功率百分比', labelLangKey: 'Dbxzlsuq_fKkrihjH_RfXVn',
      "value": "dry_contact_opening_power_percentage",
      "formField":"dry_contact_opening_power_percentage",
      "min":0,
      "max":1000,
      "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"%",
      "magnification":0.1,//倍率
      "setType":"dryContactSetting",//电池设置的标识
      "componentType":'input',
    },
    {//干接点功能
      label:'干接点关闭功率百分比', labelLangKey: 'xCrjrLVu_cLoxkcwG_eWPGZ',
      "value": "dry_contact_closing_power_percentage",
      "formField":"dry_contact_closing_power_percentage",
      "min":0,
      "max":1000,
      "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"%",
      "magnification":0.1,//倍率
      "setType":"dryContactSetting",//电池设置的标识
      "componentType":'input',
    },
    {//市电码参数设置
      "label": "有功功率", "labelLangKey": "active_power",
      "value": "pv_active_p",
      "formField":"pv_active_p",
      "children":[
        {
          "optionsVar":'pv_active_p_save_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
          "componentType":'select',
          "label": "",
           "value": "pv_active_p",
          "formField":"pv_active_p",
          "span":5,
          "internalFormField":'pv_active_p_save',//内部字段=》表单绑定的值
          // hide:true,
        },
        {
          "min":0,
          "max":100,
          "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
          "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          "verify":true,//是否要验证
          "unit":"%",
          "componentType":'input',
           "value": "pv_active_p",
          "formField":"pv_active_p",
          "span":8,
          "internalFormField":'pv_active_p_rate',//内部字段=》表单绑定的值
          "magnification":1,//倍率
            precision:0,
        },
      ]
    },
    {//市电码参数设置
      "label": "无功功率", "labelLangKey": "reactive_power",
      "value": "pv_reactive_p",
      "formField":"pv_reactive_p",
      "children":[
        {//PFModel
          "label": "PFModel",
          "value": "pv_reactive_p",
          "formField":"pv_reactive_p",
          "componentType":'select',
          "span":5,
          "optionsVar":'pf_model_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
          "internalFormField":'pf_model',//内部字段=》表单绑定的值
          placeholder:'请选择PFModel', placeholderLangKey: 'XsPamxdV_akYOetQg_UZSwG',
        },
        {//功率因素PF
          "min":-1,
          "max":1,
          "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
          "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          "verify":true,//是否要验证
          "unit":"",
          "componentType":'input',
          "value": "pv_reactive_p",
          "formField":"pv_reactive_p",
          "span":5,
          "internalFormField":'pv_reactive_p_pf',//内部字段=》表单绑定的值
          placeholder:'请输入功率因素PF', placeholderLangKey: 'HHexpdNM_XSxQLUqd_GnWto',
        },
        {//是否记忆(存储)
          "optionsVar":'pv_active_p_save_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
          "componentType":'select',
          "label": "",
          "value": "pv_reactive_p",
          "formField":"pv_reactive_p",
          "span":5,
          "internalFormField":'pv_reactive_p_save',//内部字段=》表单绑定的值
          defaultValue: 0,
          placeholder:'请选择是否记忆', placeholderLangKey: 'UykZhrFN_lLmtwCyl_bpCbQ',
        },
        {//无功功率百分比
          "min":0,
          "max":60,
          "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
          "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          "verify":true,//是否要验证
          "unit":"%",
          "componentType":'input',
          "value": "pv_reactive_p",
          "formField":"pv_reactive_p",
          "span":5,
          "internalFormField":'pv_reactive_p_rate',//内部字段=》表单绑定的值
          placeholder:'请输入无功功率百分比', placeholderLangKey: 'AXLOhLLm_IoqzDOjo_VRnyQ',
        },
        {//无功设置值
          "min":-1,
          "max":1,
          "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
          "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          "verify":true,//是否要验证
          "unit":"Var",
          "componentType":'input',
          "value": "pv_reactive_p",
          "formField":"pv_reactive_p",
          "span":5,
          "internalFormField":'pv_reactive_p_value',//内部字段=》表单绑定的值
          placeholder:'请输入无功设置值', placeholderLangKey: 'hmHUwCcE_pwJBaxXs_axphz',
        },
      ]
    },
    {//市电码参数设置
      "label": "Q (V)曲线",
      "value": "qv_line",
      "formField":"qv_line",
    },
    {//市电码参数设置
      label:'Q (V)切出高压', labelLangKey: 'WDwGXjir_AUDjsPBc_VDARt',
      "value": "qv_cut_out_high_pressure",
      "formField":"qv_cut_out_high_pressure",
      "min":173,
      "max":7620,
      "containMax":false,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"V",
      "magnification":0.1,//倍率
      "setType":"MainsCodeSetting",//电池设置的标识
      "componentType":'input',
    },
    {//市电码参数设置
      label:'Q (V)切入高压', labelLangKey: 'FQbrVeid_CKNpMvGo_juhkh',
      "value": "qv_cut_into_high_pressure",
      "formField":"qv_cut_into_high_pressure",
      "min":173,
      "max":7620,
      "containMax":false,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"V",
      "magnification":0.1,//倍率
      "setType":"MainsCodeSetting",//电池设置的标识
      "componentType":'input',
    },
    {//市电码参数设置
      label:'Q (V)切出低压', labelLangKey: 'WInNObll_RqAUtCRG_EyoDM',
      "value": "qv_cut_out_low_pressure",
      "formField":"qv_cut_out_low_pressure",
      "min":173,
      "max":7620,
      "containMax":false,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"V",
      "magnification":0.1,//倍率
      "setType":"MainsCodeSetting",//电池设置的标识
      "componentType":'input',
    },
    {//市电码参数设置
      label:'Q (V)切入低压', labelLangKey: 'TVTsEYPX_ebgHpoSW_qdxeN',
      "value": "qv_cut_into_low_pressure",
      "formField":"qv_cut_into_low_pressure",
      "min":173,
      "max":7620,
      "containMax":false,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"V",
      "magnification":0.1,//倍率
      "setType":"MainsCodeSetting",//电池设置的标识
      "componentType":'input',
    },
    {//市电码参数设置
      label:'Q (V)延长时间', labelLangKey: 'ohHHQPjn_CwJcDAkz_SaAkK',
      "value": "qv_cut_extended_time",
      "formField":"qv_cut_extended_time",
      "min":0,
      "max":200,
      "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"S",
      "magnification":1,//倍率
      "setType":"MainsCodeSetting",//电池设置的标识
      "componentType":'input',
    },
    {//市电码参数设置
      label:'Q (V)无功百分比', labelLangKey: 'kOhcnaTo_lQmHQVjS_FQtZV',
      "value": "qv_cut_reactive_power_percentage",
      "formField":"qv_cut_reactive_power_percentage",
      "min":0,
      "max":1000,
      "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"%",
      "magnification":0.1,//倍率
      "setType":"MainsCodeSetting",//电池设置的标识
      "componentType":'input',
    },
    {
      label:'市电压上限', labelLangKey: 'liNxWhCk_eWcPBLwp_kBYPc',
      "value": "pv_grid_voltage_high",
      "formField":"pv_grid_voltage_high",
      hide:true,
      "min":1,
      "max":6000,
      "containMax":false,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"V",
      "magnification":1,//倍率
      "componentType":'input',
    },
    {
      label:'市电压下限', labelLangKey: 'BhixMSBF_MsJieRlI_LgdFF',
      "value": "pv_grid_voltage_low",
      "formField":"pv_grid_voltage_low",
      hide:true,
      "min":1,
      "max":6000,
      "containMax":false,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"V",
      "magnification":1,//倍率
      "componentType":'input',
    },
    {
      label:'LoadFirst三相独立输出', labelLangKey: 'YXgBsgoU_kBopplDs_ABkNh',
      "value": "load_first_control",
      "formField":"load_first_control",
      hide:true,
      "componentType":'select',
      "optionsVar":'load_first_control_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
    },
    {
      label:'设置PF值', labelLangKey: 'JXQSLGKR_VjoRyXfa_BqOut',
      "value": "pv_power_factor",
      "formField":"pv_power_factor",
      hide:true,
      "min":-1,
      "max":1,
      "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
      "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
      "verify":true,//是否要验证
      "unit":"",
      "componentType":'input',
    },
    {
      label:'高级设置', labelLangKey: 'enUfcXYp_DXVYWaIQ_QoJGt',
      "value": "set_mult_reg",
      "formField":"set_mult_reg",
      // hide:true,
    },
  ],  
}

export default {
  normalSettingMixins2,
  advancedSettingMixins2
}