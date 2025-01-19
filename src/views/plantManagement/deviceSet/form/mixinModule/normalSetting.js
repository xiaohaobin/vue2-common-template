
import i18n from '@/i18n'
import Cookies from 'js-cookie'

/**
 * 通用设置主要配置
 * */ 
/**
 * 国际化配置
 * 所有带有label 字段的item 新增一个langKey 字段，值为国际化key
 * 所有带有notice 字段的item 新增一个noticeLangKey 字段，值为国际化key
 * */ 

export const normalSettingMixins = {
      //通用设置寄存器，下拉选项类型下拉列表配置
      normalOptions:{
      // 公用使能非使能操作
      commonEnableOptions:[
        {value:1, label: "使能", "labelLangKey": "bwWZeLSf_PNWuzKWj_xrEAq",},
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
        {value:3, label:'清除电量信息并复位校准参数为10000', disabled:true},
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
    normalRadioOptions: [
      {
        label:'国家和地区', labelLangKey: 'OXIJSTxD_YnyoucoA_jYsGv',
        "value": "country_and_area",
        "formField":"country_and_area",
        "optionsVar":"country_and_area_options",
        "componentType":'select',
      },
      {
        label:'设置开关机', labelLangKey: 'kGLNNsaF_qDYphVjT_sqfAM',
        "value": "on_off",
        "formField":"on_off",
        "optionsVar":"on_off_options",
        "componentType":'select',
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
        "formField":"grid_priority"
      },
      {
        label:'电池优先设置', labelLangKey: 'juaDHGOB_cBGzteZC_wcftX',
        "value": "battery_priority",
        "formField":"battery_priority"
      },
      {
        label:'负载优先放电停止', labelLangKey: 'XdmkpoFH_IQgRgPYr_KaTId',
        "value": "load_priority",
        "formField":"load_priority"
      },
      {
        label:'LCD语言', labelLangKey: 'ZJeyvsOT_GAoWIOpF_YjlUa',
        "value": "lcd_language",
        "formField":"lcd_language",
        "optionsVar":"lcd_language_options",
        "componentType":'select',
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
          label:'离网使能', labelLangKey: 'OyOJbgxn_iXjfwwPE_ueqjN',
          "value": "off_grid_enable",
          "formField":"off_grid_enable",
          "setType":"onGridSetting",//并离网设置的标识
          "optionsVar":'commonEnableOptions',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
          "componentType":'select',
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
        },
        {//电池设置
          label:'充电功率', labelLangKey: 'charge_power_rate_n_ser', // "充电功率",
          "value": "charge_power",
          "formField":"charge_power",
          "min":0,
          "max":10000,
          "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
          "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          "verify":true,//是否要验证
          "unit":"W",
          "magnification":0.01,//倍率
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
          "setType":"batterySetting",//电池设置的标识
          "componentType":'input',
        },
          {//电池设置
         label:'放电功率', labelLangKey: 'discharge_power_rate_n_ser', // "放电功率"
          "value": "discharge_power",
          "formField":"discharge_power",
          "min":0,
          "max":10000,
          "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
          "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          "verify":true,//是否要验证
          "unit":"W",
          notice:'强制放电功率百分比', noticeLangKey: 'ODApTySy_sPaztQte_HICSF',//提示
          "magnification":0.01,//倍率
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
            },
            {
              "min":0,
              "max":100,
              "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
              "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
              "verify":true,//是否要验证
              "unit":"%",
              "componentType":'input',
              "value": "backflow_setting",
              "formField":"backflow_setting",
              "span":8,
              "internalFormField":'backflow_setting_percent',//内部字段=》表单绑定的值
            },
          ]
        },
        {//防逆流设置
          label:'默认功率百分比', labelLangKey: 'lsWwoWsp_rmtrgPpM_fOwdK',
          "value": "default_power_percent",
          "formField":"default_power_percent",
          "min":10,
          "max":100,
          "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
          "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
          "verify":true,//是否要验证
          "unit":"%",
          notice:'防逆流失效后的默认功率', noticeLangKey: 'QWpzWtWt_zeMeJBwy_sBXXp',
          "setType":"backflowSetting",//
          "componentType":'input',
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
    //单个寄存器关键key【只针对单个寄存器进行配置的关键字段】
    formData:{
      country_and_area:1,//国家和地区
      on_off:1,//设置开关机  
      lcd_language:1,//LCD语言              
      work_model:undefined,//工作模式
      grid_type:undefined,//电网类型
      restore_factory_settings:undefined,//恢复出厂设置   
      pf_sys_year:'',  //时间设置
      system_pv_storage_mode:'',//系统光储模式

      // 并离网参数设置
      off_grid_enable:1,//离网使能
      off_grid_voltage:0,//离网电压
      off_grid_frequency:0,//离网频率
      syn:0,//SYN使能
      on_off_grid_switch_mode: undefined,//并离网切换方式
      on_off_grid_setting: undefined,//并离网设置
      manual_off_grid_enable:undefined,//手动离网使能

      // 电池参数设置
      charge_power:undefined,//充电功率
      charge_stop_soc:undefined,//充电停止SOC
      discharge_power:undefined,//放电功率,
      discharge_stop_soc:undefined,//放电停止SOC
      off_grid_discharge_stop_soc:undefined,//离网放电停止SOC
      on_grid_discharge_stop_soc:undefined,//并网放电停止SOC
      ac_charge:0,//市电充电
      ac_charge_charge_power_percentage:undefined,//市电充电功率百分比
      ac_charge_discharge_power_percentage:undefined,//市电放电功率百分比
      ac_stop_charge_soc:undefined,//AC停止充电SOC
      city_max_charge_power:undefined,//市电最大充电功率
      city_charge_stop_soc:undefined,//市电充电截止SOC
      
      // 削峰填谷设置
      xftg_power_restriction:undefined,//取电限制
      xftg_feeding_restriction:undefined,//馈电限制
      xftg_soc_enable:undefined,//削峰填谷SOC使能
      xftg_reserve_soc:undefined,//削峰填谷预留SOC
      xftg_mode_enable:undefined,//削峰填谷模式使能


      // 防逆流参数设置
      // backflow_setting:0,//单机防逆流使能
      // backflow_setting_percent:undefined,//单机防逆流功率-百分比
      default_power_percent:undefined,//默认功率百分比
      phase_control:0,//相级控制
      power_acquisition_meter:0,//功率采集计
      backflow_failure_time:undefined,//防逆流失效时间
      single_phase_backflow_enable:undefined,//单相防逆流使能

      // AFCI功能
      afci_enable:160,//AFCI使能
      afci_check_self:undefined,//AFCI自检
      afci_reset:undefined,//AFCI复位
      afci_threshold_low:20000,//AFCI阈值（低）
      afci_threshold_middle:40000,//AFCI阈值（中）
      afci_threshold_high:60000,//AFCI阈值（高）
      max_grand_total_times:40,//最大累计次数

      parallel_enable:undefined,//并机使能
      
    }
}