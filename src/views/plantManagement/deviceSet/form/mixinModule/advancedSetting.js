import i18n from '@/i18n'

/**
 * 高级设置主要配置
 * */ 
/**
 * 国际化配置
 * 所有带有label 字段的item 新增一个langKey 字段，值为国际化key
 * 所有带有notice 字段的item 新增一个noticeLangKey 字段，值为国际化key
 * */ 

export const advancedSettingMixins = {
    // 高级设置寄存器，下拉选项类型下拉列表配置
    advancedOptions:{
      // 公用使能非使能操作
      commonEnableOptions:[
      {value:1, label: "使能", "labelLangKey": "bwWZeLSf_PNWuzKWj_xrEAq",},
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
      {value: 4, label: '滞后无功功率（+）'},
      {value: 5, label: '超前无功功率（-）'},
      {value: 6, label:'Q(v)模式', labelLangKey: 'QcOLbnrU_wMSVxcVa_yVHOa'},
      {value: 7, label:'正负无功值调节', labelLangKey: 'KFYWgtCg_bRBRgnkx_qCVII'},
      {value: 8, label:'静态容性QV模式', labelLangKey: 'oraSoHXq_BqBTwXJZ_mkYlC'},
      {value: 9, label:'静态感性QV模式', labelLangKey: 'SSAzKifc_ucCOtTDY_YveQz'},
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
    advancedRadioOptions:[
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
      },
      {
        "label": "PU使能",
        "value": "pu_enable",
        "formField":"pu_enable",
        "optionsVar":'commonEnableOptions',
        "componentType":'select',
      },
      {
        "label": "RRCR使能",
        "value": "rrcr_enable",
        "formField":"rrcr_enable",
        "optionsVar":'commonEnableOptions',
        "componentType":'select',
      },
      {
        label:'电网N线不使能', labelLangKey: 'aAynXgUd_wuRtopJq_FUAMd',
        "value": "N_line_disabled",
        "formField":"N_line_disabled",
        "optionsVar":'N_line_disabled_options',
        "componentType":'select',
      },
      {//干接点功能
        label:'干接点功能', labelLangKey: 'kiLHMyBY_hdXpqLKp_GeiyK',
        "value": "dry_contact_function",
        "formField":"dry_contact_function",
        "optionsVar":'commonEnableOptions',
        "componentType":'select',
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
          },
        ]
      },
      {//市电码参数设置
        "label": "无功功率", "labelLangKey": "reactive_power",
        "value": "pv_reactive_p",
        "formField":"pv_reactive_p",
        "children":[
          {//市电码参数设置
            "label": "PFModel",
            "value": "pv_reactive_p",
            "formField":"pv_reactive_p",
            "componentType":'select',
            "span":5,
            "optionsVar":'pf_model_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "internalFormField":'pf_model',//内部字段=》表单绑定的值
          },
          {
            "optionsVar":'pv_active_p_save_options',//引用下拉列表渲染的变量，如 normalOptions[item.optionsVar]
            "componentType":'select',
            "label": "",
            "value": "pv_reactive_p",
            "formField":"pv_reactive_p",
            "span":5,
            "internalFormField":'pv_reactive_p_save',//内部字段=》表单绑定的值
          },
          {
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
          },
        ]
      },
      
      {//市电码参数设置
        label:'Q (V)切出高压', labelLangKey: 'WDwGXjir_AUDjsPBc_VDARt',
        "value": "qv_cut_out_high_pressure",
        "formField":"qv_cut_out_high_pressure",
        "min":100,
        "max":6000,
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
        "min":100,
        "max":6000,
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
        "min":100,
        "max":6000,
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
        "min":100,
        "max":6000,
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
        "formField":"set_mult_reg"
      },
    ],  
    formData:{ //单个寄存器关键key【只针对单个寄存器进行配置的关键字段】
      pv_pf_cmd_memory_state:0,//PF命令存储
      pu_enable:1,//PU使能
      rrcr_enable:1,//RRCR是使能
      N_line_disabled:0,//电网N线不使能
      // 干接点功能
      dry_contact_function:0,// 干接点功能
      dry_contact_opening_power_percentage:undefined,//干接点开通功率百分比
      dry_contact_closing_power_percentage:undefined,// 干接点关闭功率百分比

      // 需量管理/Peak Shaving
      demand_management_enable:undefined,//需量管理使能
      demand_management_downstream_power_limit:undefined,//需量管理顺流功率限值
      demand_management_upstream_power_limit:undefined,//需量管理逆流功率限值
      peak_shaving_enable:undefined,//Peak Shaving备电SOC使能
      peak_shaving_soc:undefined,//Peak Shaving备电SOC

      // 微网系统
      gen_port_device_access_type:undefined,//GEN口设备接入类型
      oil_engine_enable:undefined,//油机使能
      oil_engine_power:undefined,//油机额定功率
      oil_engine_soc_when_on_start:undefined,//离网下油机启动SOC
      oil_engine_soc_when_on_stop:undefined,//离网下油机停止SOC
      warm_up_time:undefined,//热机时间
      oil_engine_charge_power_limit:undefined,//油机充电功率限值
      meter2_enable:undefined,//电表2使能
      ac_couple_enable:undefined,//AC Couple使能
      ac_couple_charge_start_soc:undefined,//AC Couple充电启动SOC
      ac_couple_charge_stop_soc:undefined,//AC Couple充电停止SOC
      secondary_load_power_off_soc:undefined,//二次负载下电SOC

      

      
      // 有功功率
      // pv_active_p_rate:undefined,//有功功率百分比
      // pv_active_p_save:0,//有功功率是否记忆（存储）

       // 无功功率
      //  pv_reactive_p_save:0,//无功功率是否记忆（存储）
      // pv_reactive_p_rate:undefined,//无功功率百分比
      // pf_model:undefined,//无功功率PF model

      // QV参数相关
      qv_cut_out_high_pressure:undefined,//Q (V)切出高压
      qv_cut_into_high_pressure:undefined,//Q (V)切入高压
      qv_cut_out_low_pressure:undefined,//Q (V)切出低压
      qv_cut_into_low_pressure:undefined,//Q (V)切入低压
      qv_cut_extended_time:undefined,//Q (V)延长时间
      qv_cut_reactive_power_percentage:undefined,//Q (V)无功百分比

      load_first_control:1,//LoadFirst三相独立输出
      pv_power_factor:undefined,//设置PF值
      pv_grid_voltage_high:undefined,//市电压上限
      pv_grid_voltage_low:undefined,//市电压下限
      pv_grid_frequency_high:undefined,//市电频率上限
      pv_grid_frequency_low:undefined,//市电频率下限
      power_harvester:undefined,//功率采集器
      svg_enable:0,//svg 使能
    }
}