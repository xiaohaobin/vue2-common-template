<template>
  <div>
    <div class="mg-10" >
              <el-form ref="elForm" :model="formData" :rules="rules" size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form">                
                 <!-- 
                  设置开关机  on_off
                  LCD语言 lcd_language
                  工作模式 work_model
                  国家和地区 country_and_area
                  电网类型 grid_type
                  -->
                                        
                  <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                  v-for="(item,index) in ['on_off', 'lcd_language', 'work_model','restore_factory_settings','country_and_area', 'grid_type']"
                  :key="item + '-' + index" :formDefault="formData[item]"
                    @valueChange="valueChangeFn" ></device-set-select>
                
             
                <!-- <div class="radio-item">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" label="restore_factory_settings">恢复出厂设置</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col :span="10" >
                      <el-form-item><el-button type="primary" :disabled="formData.radio != 'restore_factory_settings' " size="small" @click="superParams.todoCommonSubmit()">恢复出厂</el-button></el-form-item>
                    </el-col>
                  </el-row>
                </div> -->

                <!-- system_pv_storage_mode  系统光储模式 -->
                <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, 'system_pv_storage_mode')"                   
                  :formDefault="formData.system_pv_storage_mode"
                    @valueChange="valueChangeFn" ></device-set-select>

                <div class="radio-item" v-if="isRenderByKey(normalRadioOptions,'pf_sys_year')">
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" label="pf_sys_year">{{ $t('vcaWuAwp_yinbLSZg_seMQM') }}</el-radio>
                      </el-form-item>
                    </el-col>
                    <el-col :span="10" >
                      <el-form-item prop="pf_sys_year" label="">
                        <el-date-picker type="datetime" v-model="formData.pf_sys_year"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd HH:mm:ss" value-format="yyyy-MM-dd HH:mm:ss" 
                        style="width:93%"  :id="getMD5Id('pf_sys_year')" :disabled="formData.radio != 'pf_sys_year'"
                              clearable :editable="false"></el-date-picker>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>

                
                <el-collapse v-model="subcategoriesActiveNames" >

                  <!-- 并离网参数设置 sss -->
                  <el-collapse-item name="1" v-if="isRenderByKeyList(normalRadioOptions,['off_grid_enable', 'off_grid_voltage', 'off_grid_frequency', 'syn'])">
                    <template slot="title">
                      <b class="fs-16">{{ $t('GRDsxpXM_HflRPfde_YSrlI') }}</b>
                    </template>

                    <!-- 
                        手动离网使能 manual_off_grid_enable
                        离网使能  off_grid_enable
                        SYN使能 syn
                        并离网切换方式 on_off_grid_switch_mode
                        
                       -->
                                            
                        <device-set-select v-for="(item,index) in ['manual_off_grid_enable','off_grid_enable', 'syn', 'on_off_grid_switch_mode', ]"
                        v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                        :key="item + '-' + index" :formDefault="formData[item]"
                          @valueChange="valueChangeFn" ></device-set-select>


                        <!-- 
                          并离网设置 on_off_grid_setting
                          【dtc：5600~5603逻辑，formData.on_off_grid_switch_mode !== 0 显示】
                         -->
                         <template v-if=" !(formData.on_off_grid_switch_mode === 0 && isOnRangeDtc(5600, 5603)) ">
                          <device-set-select v-for="(item,index) in ['on_off_grid_setting']"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                          :key="item + '-' + index" :formDefault="formData[item]"
                            @valueChange="valueChangeFn" ></device-set-select>
                        </template>
                          

                          <!-- 
                        离网电压 off_grid_voltage
                        离网频率 off_grid_frequency
                        【dtc：5600~5603逻辑，formData.off_grid_enable !== 0 显示】
                       -->
                        <template v-if=" !(formData.off_grid_enable === 0 && isOnRangeDtc(5600, 5603)) ">
                          <device-set-select v-for="(item,index) in [ 'off_grid_voltage', 'off_grid_frequency', ]"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                          :key="item + '-' + index" :formDefault="formData[item]"
                            @valueChange="valueChangeFn" ></device-set-select>
                        </template>
                          
                      
                  </el-collapse-item>
                  <!-- 并离网参数设置 eee -->
                 

                   <!-- 电池设置 sss -->
                   <el-collapse-item name="2" v-if="isRenderByKeyList(normalRadioOptions,['charge_power', 'charge_stop_soc','discharge_power','discharge_stop_soc','off_grid_discharge_stop_soc','on_grid_discharge_stop_soc','ac_charge'])">
                    <template slot="title">
                      <b class="fs-16">{{ $t('YwpmnaSa_hdYHiqLK_hwnXG') }}</b>
                    </template>                  
                   
                     <!-- 
                      充电功率:charge_power, 
                      充电停止SOC :charge_stop_soc，
                      放电功率:discharge_power，
                      放电停止SOC:discharge_stop_soc，
                      离网放电停止SOC：off_grid_discharge_stop_soc，
                      并网放电停止SOC: on_grid_discharge_stop_soc,
                      市电最大充电功率: city_max_charge_power,
                      市电充电截止SOC: city_charge_stop_soc
                    -->
                                           
                          <device-set-input v-for="(item,index) in ['charge_power', 'charge_stop_soc','discharge_power',
                          'discharge_stop_soc','off_grid_discharge_stop_soc','on_grid_discharge_stop_soc','city_max_charge_power','city_charge_stop_soc']"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                          :key="item + '-' + index" :formDefault="formData[item]"
                           @valueChange="valueChangeFn" ></device-set-input>                       
                   
                          <!-- 市电充电 -->
                          <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, 'ac_charge')" 
                          :formDefault="formData.ac_charge" @valueChange="valueChangeFn" ></device-set-select>           
                          
                          <!--  
                            AC充电功率百分比, 市电放电功率百分比， 市电停止充电SOC 
                            【dtc：5600~5603逻辑，formData.ac_charge !== 0 显示】
                          -->
                           <template v-if=" !(formData.ac_charge === 0 && isOnRangeDtc(5600, 5603)) ">
                              <device-set-input v-for="(item,index) in ['ac_charge_charge_power_percentage','ac_charge_discharge_power_percentage', 'ac_stop_charge_soc']"
                            v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                            :key="item + '-' + index" :formDefault="formData[item]"
                            @valueChange="valueChangeFn" ></device-set-input>
                          </template>                
                          

                  </el-collapse-item>
                  <!-- 电池设置 eee -->

                    <!-- 防逆流设置 sss -->
                    <el-collapse-item name="3" 
                    v-if="isRenderByKeyList(normalRadioOptions,['backflow_setting', 'default_power_percent','phase_control', 'power_acquisition_meter'])">
                      <template slot="title">
                        <b class="fs-16">{{ $t('qpGlgVjd_bisiTGRp_bHDQn') }}</b>
                      </template>
                      
                      <div class="radio-item">
                        <el-row class="w-100">
                          <el-col :span="$isChinese ? radioLabelColSpan2 : 11">
                            <el-form-item class="radio-form-item" label="">
                              <el-radio v-model="formData.radio" label="backflow_setting" >{{ $t('OtHBvNMI_lYlBYPve_MBPie') + $isChinese}}</el-radio>
                            </el-form-item>
                          </el-col>

                          <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, 'backflow_setting')['children'][0]" 
                          :mustRadio="false"
                          :formDefault="formData.backflow_setting" @valueChange="valueChangeFn" ></device-set-select>

                          <device-set-input v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, 'backflow_setting')['children'][1]" 
                          :mustRadio="false"
                          :formDefault="formData.backflow_setting_percent" @valueChange="valueChangeFn" ></device-set-input>

                        </el-row>
                      </div>                    

                       <!-- 
                          默认功率百分比(防逆流失效功率) default_power_percent
                          防逆流失效时间 backflow_failure_time
                        -->
                      <device-set-input v-for="(item,index) in ['default_power_percent', 'backflow_failure_time']"
                            v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                            :key="item + '-' + index" :formDefault="formData[item]"
                            @valueChange="valueChangeFn" ></device-set-input>

                      <!-- 
                        相级控制  phase_control
                        功率采集计 power_acquisition_meter
                        单相防逆流使能 single_phase_backflow_enable
                       -->
                       <device-set-select v-for="(item,index) in ['phase_control', 'power_acquisition_meter', 'single_phase_backflow_enable']"
                        v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                        :key="item + '-' + index" :formDefault="formData[item]"
                          @valueChange="valueChangeFn" ></device-set-select>
                       
                    </el-collapse-item>
                  <!-- 防逆流设置 eee -->

                   <!-- AFCI功能参数设置 sss -->
                   <el-collapse-item name="4"
                   v-if="isRenderByKeyList(normalRadioOptions,['afci_enable', 'afci_check_self','afci_reset', 'afci_threshold_low', 'afci_threshold_middle', 'afci_threshold_high', 'max_grand_total_times'])">
                    <template slot="title">
                      <b class="fs-16">{{ $t('udnVyUtx_BEASuBjA_OWHbf') }}</b>
                    </template>

                    <!-- 
                        AFCI使能  afci_enable
                        AFCI自检 afci_check_self
                        AFCI复位 afci_reset
                       -->
                                             
                          <device-set-select v-for="(item,index) in ['afci_enable', 'afci_check_self', 'afci_reset']"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                          :key="item + '-' + index" :formDefault="formData[item]"
                           @valueChange="valueChangeFn" ></device-set-select>
                      

                       

                        <!-- AFCI阈值（低）, AFCI阈值（中）,AFCI阈值（高）, 最大累计次数-->
                                            
                          <device-set-input v-for="(item,index) in ['afci_threshold_low', 'afci_threshold_middle', 'afci_threshold_high', 'max_grand_total_times']"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                          :key="item + '-' + index" :formDefault="formData[item]"
                           @valueChange="valueChangeFn" ></device-set-input>
                     
                      
                  </el-collapse-item>
                  <!-- AFCI功能参数设置 eee -->

                   <!-- 并机参数设置 sss -->
                   <el-collapse-item name="5"
                   v-if="isRenderByKeyList(normalRadioOptions,['parallel_enable'])">
                    <template slot="title">
                      <b class="fs-16">{{ $t('qAKODYux_wPLYBDsl_iyqlH') }}</b>
                    </template>

                    <!-- 
                        并机使能  parallel_enable
                       -->
                                             
                          <device-set-select v-for="(item,index) in ['parallel_enable']"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                          :key="item + '-' + index" :formDefault="formData[item]"
                           @valueChange="valueChangeFn" ></device-set-select>
                      
                  </el-collapse-item>
                  <!-- 并机参数设置 eee -->                

                   <!-- 削峰填谷参数设置 sss -->
                   <el-collapse-item name="6"
                   v-if="isRenderByKeyList(normalRadioOptions,['xftg_power_restriction','xftg_feeding_restriction','xftg_soc_enable','xftg_reserve_soc',])">
                    <template slot="title">
                      <b class="fs-16">{{ $t('LkseFjaC_RCMKEOfz_RFqxD') }}</b>
                    </template>

                      <!-- 
                        xftg_mode_enable:削峰填谷模式使能
                      xftg_power_restriction:,//取电限制
                      xftg_feeding_restriction:,//馈电限制
                      xftg_soc_enable:,//削峰填谷SOC使能
                      xftg_reserve_soc:,//削峰填谷预留SOC
                    -->
                      <template v-for="(item,index) in ['xftg_mode_enable','xftg_power_restriction','xftg_feeding_restriction','xftg_soc_enable','xftg_reserve_soc',]">
                          <device-set-select v-if="getItemByListAndKey(normalRadioOptions, item)?.componentType == 'select'"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                          :key="index + '-select'" :formDefault="formData[item]"
                           @valueChange="valueChangeFn" ></device-set-select>
                           <device-set-input v-else-if="getItemByListAndKey(normalRadioOptions, item)?.componentType == 'input'"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(normalRadioOptions, item)" 
                          :key="index+ '-input'" :formDefault="formData[item]"
                           @valueChange="valueChangeFn" ></device-set-input>
                      </template>
                                             
                          
                      
                  </el-collapse-item>
                  <!-- 削峰填谷参数设置 eee -->

                  <!-- 能量管理参数设置 sss -->
                  <el-collapse-item name="7" v-if="isRenderByKey(normalRadioOptions,'priority_timing')">
                    <template slot="title">
                      <b class="fs-16">{{ $t('SmrtXtRe_toTzjoPc_LuOqo')}} </b>
                    </template>
                    <el-row class="w-100">
                      <el-col :span="radioLabelColSpan2">
                        <el-form-item class="radio-form-item" label="">
                          <el-radio v-model="formData.radio" :label="'priority_timing'">{{ $t('NOJyysgT_vlCIXKlj_ibiRC') }}</el-radio>
                        </el-form-item>
                      </el-col>                    
                    </el-row>

                    <el-row class="w-100">
                      <el-col :span="24">
                      <el-table
                        :data="formData.priority_timing_set_timeList"
                        stripe
                        :header-cell-style="tableStyleConfig['header-cell-style']"
                        :cell-style="tableStyleConfig['cell-style']"
                        size="mini"
                        style="width: 100%">                                  

                          <el-table-column
                            :label="$t('SYkZsrBv_pCLbnwLA_EaTfP')"
                            width="150"
                            >
                            <template slot-scope="scope">
                              <div>{{ $t('SYkZsrBv_pCLbnwLA_EaTfP')+(scope.$index+1) }}</div>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('oHJAYsSW_QfRggTmT_VByXP')"
                            width="180px"
                            >
                            <template slot-scope="scope">
                                <el-form-item :prop="'priority_timing_set_timeList_startTime_'+ (scope.$index+1)" label="" class="w-100">
                                  <el-time-select
                                    :placeholder="$t('oHJAYsSW_QfRggTmT_VByXP')"
                                    style="width:120px"
                                    v-model="scope.row.startTime"
                                    :disabled="formData.radio != 'priority_timing' "
                                    :id="getMD5Id('priority_timing_set_timeList_startTime_'+ (scope.$index+1))"
                                    :picker-options="{ ...commonPickerOptions, maxTime: scope.row.endTime}">
                                  </el-time-select>
                                </el-form-item>
                                
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('dHGfvvCL_GSmuZFQs_eSdZK')"
                            width="180px"
                            >
                            <template slot-scope="scope">
                              <el-form-item :prop="'priority_timing_set_timeList_endTime_'+ (scope.$index+1)" label="" class="w-100">
                                <el-time-select
                                  :placeholder="$t('dHGfvvCL_GSmuZFQs_eSdZK')"
                                  style="width:120px"
                                  v-model="scope.row.endTime"
                                  :disabled="formData.radio != 'priority_timing' "
                                  :id="getMD5Id('priority_timing_set_timeList_endTime_'+ (scope.$index+1))"                                  
                                  :picker-options="{ ...commonPickerOptions, minTime: scope.row.startTime}">
                                </el-time-select>
                              </el-form-item>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('unzWpRjL_aqetrEIu_HJjae') + '(W)'"
                            width="250px"
                            align="right"
                            v-if="isOnRangeDtc(5600, 5699)"
                            >
                            <template slot-scope="scope">
                              <el-form-item :prop="'priority_timing_set_timeList_chargeAndDischargePower_'+ (scope.$index+1)"  class="w-100 el-form-item-no-star" >
                                <span slot="label">
                                  <div style="width: 80px;">{{ getTxtByChargeAndDischargePower(scope.row.chargeAndDischargePower) }}</div>
                                </span>
                                <el-input-number v-model="scope.row.chargeAndDischargePower" :placeholder="$t('input_hint')"  
                                :min="-100" 
                                :max="100" 
                                :controls="false" 
                                :precision="1" 
                                :id="getMD5Id('priority_timing_set_timeList_chargeAndDischargePower_'+ (scope.$index+1))" 
                                style="width:100px"
                                :disabled="formData.radio != 'priority_timing' "></el-input-number>
                              </el-form-item>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('bwWZeLSf_PNWuzKWj_xrEAq')"
                            width="160px"
                            >
                            <template slot-scope="scope">
                              <el-form-item label="">
                                <el-select v-model="scope.row.enable" :placeholder="$t('select_hint')" :disabled="formData.radio != 'priority_timing'" 
                                :id="getMD5Id('priority_timing-timeList-enable-'+ (scope.$index+1))">
                                  <el-option v-for="(item, index) in commonEnableOptions" :key="index" :label="item.label" :value="item.value"
                                    :disabled="item.disabled"></el-option>
                                </el-select>
                              </el-form-item>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('vRiFvVMk_alhaACom_VSHcv')"
                            width="180px"
                            v-if="!isOnRangeDtc(5600, 5699)"
                            >
                            <template slot-scope="scope">
                              <el-form-item label="">
                                <el-select v-model="scope.row.dayType" :placeholder="$t('select_hint')" :disabled="formData.radio != 'priority_timing'" 
                                :id="getMD5Id('priority_timing-timeList-dayType-'+ (scope.$index+1))">
                                  <el-option v-for="(item, index) in dayTypeOptions" :key="index" :label="item.label" :value="item.value"
                                    :disabled="item.disabled"></el-option>
                                </el-select>
                              </el-form-item>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('FdxJCHVS_IvSEpHLT_UibHE')"
                            width="180px"
                            >
                            <template slot-scope="scope">
                              <el-form-item label="">
                                <el-select v-model="scope.row.priority" :placeholder="$t('select_hint')" :disabled="formData.radio != 'priority_timing'" 
                                :id="getMD5Id('priority_timing-timeList-priority-'+ (scope.$index+1))">
                                  <el-option v-for="(item, index) in priorityTypeOptions" :key="index" :label="item.label" :value="item.value"
                                    :disabled="item.disabled"></el-option>
                                </el-select>
                              </el-form-item>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('DceubwKA_cRdfQWvr_OqrGS')"
                            width="120px"
                            fixed="right"
                            >
                            <template slot-scope="scope">
                              <el-button type="text" @click="deleteHandleClick(scope.$index, scope.row)" class="ml-5 " :title="$t('delete')" 
                                :disabled="formData.radio != 'priority_timing'">
                                <svg class="iconpark-icon"><use href="#shanchu-dbdn1dhm"></use></svg>
                              </el-button>
                            </template>
                          </el-table-column>
                          
                      </el-table>
                    </el-col>

                    <el-col :span="12" class="mt-10">
                      <el-form-item class="radio-form-item" label="">
                          <el-button  type="primary" :disabled="formData.radio != 'priority_timing' " icon="el-icon-circle-plus-outline" size="small" @click="addTimeListItem">{{ $t('NJcTecEe_qensRWln_niHjH') }}</el-button>
                        </el-form-item>
                    </el-col>
                  </el-row>

                    
                  </el-collapse-item>
                  <!-- 能量管理参数设置 eee -->

                </el-collapse>

               

               
                <!-- 电网优先设置 sss -->
                <div class="radio-item" v-if="isRenderByKey(normalRadioOptions,'grid_priority')">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" :label="'grid_priority'">{{ $t('djGmtdRV_pYCRgswJ_QiPAB') }}</el-radio>
                      </el-form-item>
                    </el-col>                    
                  </el-row>
                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('tWyDlpYw_cpFozqto_iRVLJ') }}</span></el-col>  
                    <el-col :span="10">
                      <div class="w-100 flex-flex-start">
                        <el-form-item prop="dischargePower" label="">
                          <el-input-number v-model="formData.dischargePower" :placeholder="$t('input_hint')"  
                          :min="getNumberInputMin(discharge_power_rule)" 
                           :max="getNumberInputMax(discharge_power_rule)" 
                          :controls="false" 
                          :precision="1" 
                          :name="getMD5Id('grid_priority-dischargePower')"
                          :id="getMD5Id('grid_priority-dischargePower')"
                          style="width:100%"
                          :disabled="formData.radio != 'grid_priority' "></el-input-number>
                          <span class="time-form-label-unit">{{ discharge_power_rule.unit }}</span>
                        </el-form-item>
                        <span class="time-form-label">{{ $baseUnit.getInputRangerText( discharge_power_rule ) }}</span>
                      </div>
                    </el-col>
                  </el-row>

                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('TXUubjNq_ofVOZaGJ_agRby') }}</span></el-col>  
                    <el-col :span="10">
                      <div class="w-100 flex-flex-start">
                        <el-form-item prop="dischargeStopSoc" label="">
                          <el-input-number v-model="formData.dischargeStopSoc" :placeholder="$t('input_hint')"  
                          :min="getNumberInputMin(discharge_stop_soc_rule)" 
                           :max="getNumberInputMax(discharge_stop_soc_rule)" 
                          :controls="false" 
                          :precision="1" 
                          :name="getMD5Id('grid_priority-dischargeStopSoc')"
                          :id="getMD5Id('grid_priority-dischargeStopSoc')"
                          style="width:100%"
                          :disabled="formData.radio != 'grid_priority' "></el-input-number>
                          <span class="time-form-label-unit">{{ discharge_stop_soc_rule.unit }}</span>
                        </el-form-item>
                        <span class="time-form-label">{{ $baseUnit.getInputRangerText( discharge_stop_soc_rule ) }}</span>
                      </div>
                    </el-col>
                  </el-row>

                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('SYkZsrBv_pCLbnwLA_EaTfP') }}</span></el-col>  
                    <el-col :span="18">
                      <el-table
                        :data="formData.grid_priority_set_timeList"
                        stripe
                        :header-cell-style="tableStyleConfig['header-cell-style']"
                        :cell-style="tableStyleConfig['cell-style']"
                        size="mini"
                        style="width: 100%">                                  

                          <el-table-column
                            :label="$t('SYkZsrBv_pCLbnwLA_EaTfP')"
                            >
                            <template slot-scope="scope">
                              <div>{{ $t('SYkZsrBv_pCLbnwLA_EaTfP')+scope.row.id }}</div>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('oHJAYsSW_QfRggTmT_VByXP')"
                            >
                            <template slot-scope="scope">
                                <el-form-item :prop="'grid_priority_set_timeList_startTime_'+ scope.row.id" label="" class="w-100">
                                  <el-time-select
                                    :placeholder="$t('oHJAYsSW_QfRggTmT_VByXP')"
                                    v-model="scope.row.startTime"
                                    :disabled="formData.radio != 'grid_priority' "
                                    :id="getMD5Id('grid_priority_set_timeList_startTime_'+ scope.row.id)"
                                    style="width: 100%"
                                    :picker-options="{ ...commonPickerOptions, maxTime: scope.row.endTime}">
                                  </el-time-select>
                                </el-form-item>
                                
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('dHGfvvCL_GSmuZFQs_eSdZK')"
                            >
                            <template slot-scope="scope">
                              <el-form-item :prop="'grid_priority_set_timeList_endTime_'+ scope.row.id" label="" class="w-100">
                                <el-time-select
                                  :placeholder="$t('dHGfvvCL_GSmuZFQs_eSdZK')"
                                  v-model="scope.row.endTime"
                                  :disabled="formData.radio != 'grid_priority' "
                                  :id="getMD5Id('grid_priority_set_timeList_endTime_'+ scope.row.id)"
                                  style="width: 100%"
                                  :picker-options="{ ...commonPickerOptions, minTime: scope.row.startTime}">
                                </el-time-select>
                              </el-form-item>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('bwWZeLSf_PNWuzKWj_xrEAq')"
                            >
                            <template slot-scope="scope">
                              <el-form-item label="">
                                <el-select v-model="scope.row.enable" :placeholder="$t('select_hint')" :disabled="formData.radio != 'grid_priority'" 
                                :id="getMD5Id('grid_priority-timeList-enable-'+ scope.row.id)">
                                  <el-option v-for="(item, index) in commonEnableOptions" :key="index" :label="item.label" :value="item.value"
                                    :disabled="item.disabled"></el-option>
                                </el-select>
                              </el-form-item>
                            </template>
                          </el-table-column>
                          
                      </el-table>
                    </el-col>
                  </el-row>

                </div> 
                <!-- 电网优先设置 eee-->

                 <!-- 电池优先设置 sss -->
                 <div class="radio-item" v-if="isRenderByKey(normalRadioOptions,'battery_priority')">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" :label="'battery_priority'">{{ $t('juaDHGOB_cBGzteZC_wcftX') }}</el-radio>
                      </el-form-item>
                    </el-col>                    
                  </el-row>
                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('PmFSQOrK_BZmuSnSC_oveMr') }}</span></el-col>  
                    <el-col :span="10">
                      <div class="w-100 flex-flex-start">
                        <el-form-item prop="chargePower" label="">
                          <el-input-number v-model="formData.chargePower" :placeholder="$t('input_hint')"  
                          :min="getNumberInputMin(charge_power_rule)" 
                           :max="getNumberInputMax(charge_power_rule)" 
                          :controls="false" 
                          :precision="1" 
                          :name="getMD5Id('battery_priority-chargePower')"
                          :id="getMD5Id('battery_priority-chargePower')"
                          style="width:100%"
                          :disabled="formData.radio != 'battery_priority' "></el-input-number>
                          <span class="time-form-label-unit">{{ charge_power_rule.unit }}</span>
                        </el-form-item>
                        <span class="time-form-label">{{ $baseUnit.getInputRangerText( charge_power_rule ) }}</span>
                      </div>
                    </el-col>
                  </el-row>

                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('LTYqPEfl_TxapeFSN_liRKF') }}</span></el-col>  
                    <el-col :span="10">
                      <div class="w-100 flex-flex-start">
                        <el-form-item prop="chargeStopSoc" label="">
                          <el-input-number v-model="formData.chargeStopSoc" :placeholder="$t('input_hint')"  
                          :min="getNumberInputMin(charge_stop_soc_rule)" 
                           :max="getNumberInputMax(charge_stop_soc_rule)" 
                          :controls="false" 
                          :precision="1" 
                          :name="getMD5Id('battery_priority-chargeStopSoc')"
                          :id="getMD5Id('battery_priority-chargeStopSoc')"
                          style="width:100%"
                          :disabled="formData.radio != 'battery_priority' "></el-input-number>
                          <span class="time-form-label-unit">{{ charge_stop_soc_rule.unit }}</span>
                        </el-form-item>                       
                        <span class="time-form-label">{{ $baseUnit.getInputRangerText( charge_stop_soc_rule ) }}</span>
                      </div>
                    </el-col>
                  </el-row>
                 
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('RRJfltiA_SagPfTYp_ZRyaP') }}</span></el-col>  
                    <el-col :span="10">
                      <div class="w-100 flex-flex-start">
                        <el-form-item  label="">
                          <el-select v-model="formData.acChargeEnable" :placeholder="$t('select_hint')" :disabled="formData.radio != 'battery_priority'" style="width:93%"
                            :id="getMD5Id('battery_priority_set_AC_charge_enable')">
                              <el-option v-for="(item, index) in commonEnableOptions" :key="index" :label="item.label" :value="item.value"
                                :disabled="item.disabled"></el-option>
                            </el-select>
                        </el-form-item>
                        
                      </div>
                    </el-col>
                  </el-row>
                  

                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('SYkZsrBv_pCLbnwLA_EaTfP') }}</span></el-col>  
                    <el-col :span="18">
                      <el-table
                        :data="formData.battery_priority_set_timeList"
                        stripe
                        :header-cell-style="tableStyleConfig['header-cell-style']"
                        :cell-style="tableStyleConfig['cell-style']"
                        size="mini"
                        style="width: 100%">                                  

                          <el-table-column
                            :label="$t('SYkZsrBv_pCLbnwLA_EaTfP')"
                            >
                            <template slot-scope="scope">
                              <div>{{ $t('SYkZsrBv_pCLbnwLA_EaTfP')+scope.row.id }}</div>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('oHJAYsSW_QfRggTmT_VByXP')"
                            >
                            <template slot-scope="scope">
                                <el-form-item :prop="'battery_priority_set_timeList_startTime_'+ scope.row.id" label="" class="w-100">
                                  <el-time-select
                                    :placeholder="$t('oHJAYsSW_QfRggTmT_VByXP')"
                                    v-model="scope.row.startTime"
                                    :disabled="formData.radio != 'battery_priority' "
                                    :id="getMD5Id('battery_priority_set_timeList_startTime_'+ scope.row.id)"
                                    style="width: 100%"
                                    :picker-options="{ ...commonPickerOptions, maxTime: scope.row.endTime}">
                                  </el-time-select>
                                </el-form-item>
                                
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('dHGfvvCL_GSmuZFQs_eSdZK')"
                            >
                            <template slot-scope="scope">
                              <el-form-item :prop="'battery_priority_set_timeList_endTime_'+ scope.row.id" label="" class="w-100">
                                <el-time-select
                                  :placeholder="$t('dHGfvvCL_GSmuZFQs_eSdZK')"
                                  v-model="scope.row.endTime"
                                  :disabled="formData.radio != 'battery_priority' "
                                  :id="getMD5Id('battery_priority_set_timeList_endTime_'+ scope.row.id)"
                                  style="width: 100%"
                                  :picker-options="{ ...commonPickerOptions, minTime: scope.row.startTime}">
                                </el-time-select>
                              </el-form-item>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('bwWZeLSf_PNWuzKWj_xrEAq')"
                            >
                            <template slot-scope="scope">
                              <el-form-item label="">
                                <el-select v-model="scope.row.enable" :placeholder="$t('select_hint')" :disabled="formData.radio != 'battery_priority'" 
                                :id="getMD5Id('battery_priority-timeList-enable-'+ scope.row.id)">
                                  <el-option v-for="(item, index) in commonEnableOptions" :key="index" :label="item.label" :value="item.value"
                                    :disabled="item.disabled"></el-option>
                                </el-select>
                              </el-form-item>
                            </template>
                          </el-table-column>
                          
                      </el-table>
                    </el-col>
                  </el-row>

                </div>
                <!-- 电池优先设置 eee -->

                <!-- 负载优先sss -->
                <div class="radio-item" v-if="isRenderByKey(normalRadioOptions,'load_priority')">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" :label="'load_priority'">{{ $t('QGWBmcog_OORzhysB_HBcsh') }}</el-radio>
                      </el-form-item>
                    </el-col>                    
                  </el-row>
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('TXUubjNq_ofVOZaGJ_agRby') }}</span></el-col>  
                    <el-col :span="10">
                      <div class="w-100 flex-flex-start">
                        <el-form-item prop="load_priority" label="">
                          <el-input-number v-model="formData.load_priority" :placeholder="$t('input_hint')"  
                          :min="getNumberInputMin(load_priority_set_discharge_stop_rule)" 
                           :max="getNumberInputMax(load_priority_set_discharge_stop_rule)" 
                          :controls="false" 
                          :precision="1" 
                          :name="getMD5Id('load_priority')"
                          :id="getMD5Id('load_priority')"
                          style="width:100%"
                          :disabled="formData.radio != 'load_priority' "></el-input-number>
                          <span class="time-form-label-unit">{{ load_priority_set_discharge_stop_rule.unit }}</span>
                        </el-form-item>
                        <span class="time-form-label">{{ $baseUnit.getInputRangerText( load_priority_set_discharge_stop_rule ) }}</span>
                      </div>
                    </el-col>
                  </el-row>
                </div>
                <!-- 负载优先eee -->
              </el-form>

            </div>
  </div>
</template>

<script>

/**
 * 寄存器组件搭建
 * 1、混入写入配置，混入变量下 normalRadioOptions 设置
 * 2、下拉框的寄存器使用批处理创建可搭建 混入变量下 normalOptions 设置
 * 3、定好唯一寄存器key之后，定义表单绑定之变量，校验规则变量
 * */ 

  import { mixins  } from './form-mixins'
  import DeviceDtcLib from "@/utils/deviceDtcLib"
  import {timeStringToTimestamp, isUnion} from '@/utils/index'
  // 
  import deviceSetInput from '@/views/plantManagement/deviceSet/components/deviceSetInput'
  import deviceSetSelect from '@/views/plantManagement/deviceSet/components/deviceSetSelect'
// src\views\plantManagement\deviceSet\form\mixinModule\normalSetting.js
  import {normalSettingMixins} from '@/views/plantManagement/deviceSet/form/mixinModule/normalSetting'


  let DeviceDtcLibFn;
  let commonPPRule = {
            "min":0,
            "max":100,
            "containMax":true,//是否包含最大，如果是用“]”标识,否则用“)”标识
            "containMin":true,//是否包含最小，如果是用“[”标识,否则用“(”标识
            "verify":true,
            "unit":"%",
          };
  
  export default {
    // name:"",
    mixins:[mixins],
    data(){
      return{
         // 设备信息，关键判断条件
         deviceInfo:{},  
         subcategoriesActiveNames:['1','2','3','4','5','6','7'],//通用子分类 标识         
         formData:{
          radio: undefined,        
          // // 防逆流参数设置
          backflow_setting:0,//单机防逆流使能
          backflow_setting_percent:undefined,//单机防逆流功率-百分比
          
          //能量管理时间段设置 priority_timing
          priority_timing_set_timeList:[
              {startTime:"", endTime:"", enable:1,  dayType:0, priority: 0, chargeAndDischargePower:undefined,},
              {startTime:"", endTime:"", enable:1,  dayType:0, priority: 0, chargeAndDischargePower:undefined,},
              {startTime:"", endTime:"", enable:1,  dayType:0, priority: 0, chargeAndDischargePower:undefined,},
          ],        

          /*电网优先设置字段  grid_priority*/ 
          dischargePower:100,//放电功率百分比
          dischargeStopSoc:10,//放电停止SOC          
          grid_priority_set_timeList:[
              {startTime:"", endTime:"", enable:1, id:1},
              {startTime:"", endTime:"", enable:1, id:2},
              {startTime:"", endTime:"", enable:1, id:3},
          ],

          /*电池优先设置字段 battery_priority*/ 
          chargePower:100,//充电功率百分比
          chargeStopSoc:100,//充电停止SOC  
          acChargeEnable:0,//AC充电使能 
          battery_priority_set_timeList:[
              {startTime:"", endTime:"", enable:0, id:1},
              {startTime:"", endTime:"", enable:0, id:2},
              {startTime:"", endTime:"", enable:0, id:3},
          ],

          /*负载优先放电停止 load_priority*/ 
          load_priority:10
        },      
        // 业务需求定义输入范围，结合deviceInfo字段获取当当前设备设置的限制输入范围item  最终根据bigType  deviceModelType字段判断
        inputRangeMap:{        
          discharge_power_rule:[//电网优先---放电功率百分比 规则字典
            {min:5, max:100, containMin:true,containMax:true, bigType:3, magnification:1, defaultValue:100, verify:true,},
            {min:0, max:100, containMin:true,containMax:true, bigType:1, magnification:1, defaultValue:100, verify:true,},
            {min:0, max:100, containMin:true,containMax:true, bigType:undefined, magnification:1, defaultValue:100, verify:true,},//非单相、三相
          ],         
        },
        // 电网优先规则
        discharge_power_rule:{...commonPPRule},
        discharge_stop_soc_rule:{...commonPPRule},
        // 电池先规则
        charge_power_rule:{...commonPPRule},
        charge_stop_soc_rule:{...commonPPRule},
        // 负载有限放电停止SOC
        load_priority_set_discharge_stop_rule:{...commonPPRule},
      }
    },
    components:{deviceSetInput, deviceSetSelect},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    inject: ['superParams'],//父组件提供参数
    props:{}, 
    computed:{                  
      
      rules(){
        const _this = this;
        // 电网优先设置不能空的规则
        const gridPrioritySetNotNullValidRule = function(rule, value, callback){
          if(_this.formData.radio == 'grid_priority'){
            let f = rule.field;
            let ss = 'grid_priority_set_timeList_';
            if(f.indexOf(ss) >= 0){//时间段的
              let propAndSort = f.slice(ss.length);
              let aPropAndSort = propAndSort.split('_'); 
              let timeValue = _this.formData.grid_priority_set_timeList[aPropAndSort[1]*1-1][aPropAndSort[0]];
              if(!timeValue){
                return callback( new Error( _this.$t('common.notNull')) ); 
              }
              return callback();
            
            }else{
              if(value !== undefined && value !== '') return callback();
              return callback( new Error( _this.$t('common.notNull')) );    
            }
                  
          }else{
            return callback();
          }
          
        }
        const notNullValidRule = [
            {
              required: true,
              validator:gridPrioritySetNotNullValidRule,
              trigger: 'change'
            },
        ];

        // 电池优先设置不能空的规则
        const batteryPrioritySetNotNullValidRule = function(rule, value, callback){
          if(_this.formData.radio == 'battery_priority'){
            let f = rule.field;
            let ss = 'battery_priority_set_timeList_';
            if(f.indexOf(ss) >= 0){//时间段的
              let propAndSort = f.slice(ss.length);
              let aPropAndSort = propAndSort.split('_'); 
              let timeValue = _this.formData.battery_priority_set_timeList[aPropAndSort[1]*1-1][aPropAndSort[0]];
              if(!timeValue){
                return callback( new Error( _this.$t('common.notNull')) ); 
              }
              return callback();
            
            }else{
              if(value !== undefined && value !== '') return callback();
              return callback( new Error( _this.$t('common.notNull')) );    
            }
                  
          }else{
            return callback();
          }
          
        }
        const notNullValidRule2 = [
            {
              required: true,
              validator:batteryPrioritySetNotNullValidRule,
              trigger: 'change'
            },
        ];

        // 能量管理设置不能空的规则
        const energyManagementSetNotNullValidRule = function(rule, value, callback){
          if(_this.formData.radio == 'priority_timing'){
            let f = rule.field;
            
            let ss = 'priority_timing_set_timeList_';
            let propAndSort = f.slice(ss.length);
            let aPropAndSort = propAndSort.split('_'); 
            if(f.indexOf(ss) >= 0){//时间段的
              let startTimeValue = _this.formData.priority_timing_set_timeList[aPropAndSort[1]*1-1]['startTime'];
              let endTimeValue = _this.formData.priority_timing_set_timeList[aPropAndSort[1]*1-1]['endTime'];
              if(aPropAndSort[0] == 'chargeAndDischargePower'){//验证充放电功率 
                let chargeAndDischargePowerValue = _this.formData.priority_timing_set_timeList[aPropAndSort[1]*1-1][aPropAndSort[0]];
                if((startTimeValue || endTimeValue) && !chargeAndDischargePowerValue){//有输入时间段必选充放电功率
                  return callback( new Error( _this.$t('common.notNull')) ); 
                }
              }

              // 校验所有字段
              // let timeValue = _this.formData.priority_timing_set_timeList[aPropAndSort[1]*1-1][aPropAndSort[0]];
              // if(!timeValue){
              //   return callback( new Error( _this.$t('common.notNull')) ); 
              // }
              return callback();
            
            }           
            else{
              if(value !== undefined && value !== '') return callback();
              return callback( new Error( _this.$t('common.notNull')) );    
            }
                  
          }else{
            return callback();
          }
          
        }
        const notNullValidRule3 = [
            {
              required: true,
              validator:energyManagementSetNotNullValidRule,
              trigger: 'change'
            },
        ];
        //动态生成能量管理时间段规则         
        function getEnergyManagementTimeListRule(){
          let energyManagementTimeListRule = {};       
          let len = 9;
          for (let index = 1; index <= len; index++) {
            energyManagementTimeListRule[ 'priority_timing_set_timeList_startTime_'+index ] = notNullValidRule3;
            energyManagementTimeListRule[ 'priority_timing_set_timeList_endTime_'+index ] = notNullValidRule3;
            energyManagementTimeListRule[ 'priority_timing_set_timeList_chargeAndDischargePower_'+index ] = notNullValidRule3;
          }
          return energyManagementTimeListRule
        }

        let ruleRes = {
          // 电网优先验证规则
          dischargePower:notNullValidRule,
          dischargeStopSoc: notNullValidRule,
          // 电池优先验证规则
          chargePower:notNullValidRule2,
          chargeStopSoc: notNullValidRule2,
          // 单机防逆流百分比
          backflow_setting_percent: this.getNotNullRuleBykey('backflow_setting'),
        };
        //校验不为空的key 规则
        let commonNotNullRuleKey = [
          'load_priority',
          // 防逆流参数设置【多寄存器】
          'backflow_setting',
          'default_power_percent',
          
        ].concat(Object.keys(normalSettingMixins.formData))

        let commonNotNullRule = this.getCommonNotNullRule(commonNotNullRuleKey)

        return {
          ...ruleRes, 
          ...commonNotNullRule, 
          ...getEnergyManagementTimeListRule()
        };

      },
     
    },   
    watch:{},
    created(){      
      // 更新引入表单配置的模块
      this.updateModule(1);

      this.formData = {...this.formData,...normalSettingMixins.formData};

      let currDeviceInfo = localStorage.getItem('curr-device-info');
      if(currDeviceInfo) this.deviceInfo = JSON.parse(currDeviceInfo);

      DeviceDtcLibFn = new DeviceDtcLib(this.deviceInfo);
      let deviceInfoHasBigType = DeviceDtcLibFn.getDeviceInfoByDtc();
      this.deviceInfo = {...deviceInfoHasBigType, ...this.deviceInfo};//有了bigType和 deviceModelType字段

       // 重新设置范围
       this.resetInputRange();

      //  电网优先时间段，电池优先时间段重新定义长度定义（默认3个）  
      this.resetLenForTimeList('battery_priority', 'battery_priority_set_timeList');
      this.resetLenForTimeList('grid_priority', 'grid_priority_set_timeList');
    },
    mounted(){
    //  console.info('当前dtc：',this.currDeviceDtc)
    },
    methods:{ 
      /**
       * 电网优先时间段，电池优先时间段重新定义长度定义（默认3个）  
       * @param {String} radioKey 包含：battery_priority，grid_priority
       * @param {String} timeListVar 包含：battery_priority_set_timeList，grid_priority_set_timeList
       * 
      */
      resetLenForTimeList(radioKey,timeListVar){
        let priority_config = this.getItemByListAndKey(this.normalRadioOptions, radioKey);
        if(priority_config.timeListLength){
          let list = [];
          for (let index = 0; index < priority_config.timeListLength; index++) {
            list.push({startTime:"", endTime:"", enable:1, id:index+1 })
          }
          this.formData[timeListVar] = list;
        }
      
      },
      // 重新设置范围
      resetInputRange(){
        let resMap = {};
        for(let key in this.inputRangeMap){
          let list = this.inputRangeMap[key].filter((item)=>{
            return item.bigType === this.deviceInfo.bigType;
          });
          if(list.length){
            resMap[key] = list[0]
          }
        }
        for(let k in resMap){
          this[k] = {...this[k], ...resMap[k]}
        }
      },
      set_date_yyyy_change(){
        if(this.formData.pf_sys_year.set_date_dd > this.set_date_dd_options.length) this.formData.pf_sys_year.set_date_dd = this.set_date_dd_options.length;
      },      
      getDateTimeList(min,max,unit){
        let list = [];
        for (let index = min; index <= max; index++) {
          list.push({
            label:index +' ' + unit,
            value:index
          })
        }
        return list
      },
      submitForm() {        
        // 校验能量管理时间段之间是否交叉并集 grid_priority_set_timeList
        let hasTimeListReg = ['priority_timing', 'grid_priority',"battery_priority"];
        let hasTimeListMap = {
          'priority_timing':'priority_timing_set_timeList',
          'grid_priority':'grid_priority_set_timeList',
          'battery_priority':'battery_priority_set_timeList'
        };        
        if( hasTimeListReg.includes(this.formData.radio)){
          let key = hasTimeListMap[this.formData.radio];
          let b = this.isTimeCross(this.formData[key]);
          if(b === true) return this.$baseMessage(this.$t('JFiGbcjY_yEFUNgah_NSzNt'),'warning');
          if(b === undefined) return this.$baseMessage(this.$t('HGApGXvm_MgwwMvIp_xSrFc'),'warning')
        }
      
        this.$refs['elForm'].validate(valid => {
          if (!valid) return;
          console.log('提交通过')
          this.setDeviceParam()
          // TODO 提交表单
        })
      },
      resetForm() {
        this.$refs['elForm'].resetFields()
      },
      //向父组件发送设置参数
      setDeviceParam(){
        this.$emit('setDeviceParam', this.getSubmitData())
      },
      //回写表单
      blackWriteForm(data){
        let oItem = this.getItemByListAndKey(this.normalRadioOptions, this.formData.radio);
        let sList = ['grid_priority','battery_priority','priority_timing'];
        if(sList.includes(this.formData.radio) ){//电网,电池优先
          // 赋值id
          data.timeList.forEach((item,index)=>{
            item.enable = Number(item.enable);
            item.id = item.index !== undefined ? item.index : (index + 1);
          });
          for(let key in data){
            if(key == 'timeList'){
              if(this.formData.radio == 'grid_priority'){
                this.formData.grid_priority_set_timeList = data[key]
              }
              else if(this.formData.radio == 'battery_priority'){
                this.formData.battery_priority_set_timeList = data[key]
              }
              else if(this.formData.radio == 'priority_timing'){
                data[key].forEach((item)=>{
                  if(item.dateType) item.dateType = Number(item.dateType);
                  item.priority = Number(item.priority);
                })
                this.formData.priority_timing_set_timeList = data[key]
              }
            }else{
              this.formData[key] = data[key]*1;
            }
          }
        }      
        else{
          this.formData[this.formData.radio] = data;
          if(oItem.children){//单个key，多个值的回写
            oItem.children.forEach((item)=>{              
              if(item.internalFormField){
                this.formData[item.internalFormField] = data[item.internalFormField];
              }             
            });
          }
        }
      },
      getSubmitData(){   
        // 电网优先，电池优先，负载优先特殊处理参数配置        
        let fieldParamConfig = {
          "battery_priority":["chargePower","chargeStopSoc","acChargeEnable","battery_priority_set_timeList"],
          "grid_priority":["dischargePower","dischargeStopSoc","grid_priority_set_timeList"],
          "priority_timing":["priority_timing_set_timeList"]
        }
        let res = {};     
        let list = this.normalRadioOptions.filter((item)=>{
          return this.formData.radio == item.value;
        });
        let field = list[0].formField;
        let radio = this.formData.radio;  
        res.type = radio;
        res.value= this.formData[field];              

        if(list[0].children){//单key多值
          let jsonValue = {};
          list[0].children.forEach((item)=>{
            if(item.internalFormField) jsonValue[item.internalFormField] = this.formData[item.internalFormField];
          });
          if(JSON.stringify(jsonValue) != "{}") {
            res.jsonValue = jsonValue;
            delete res.value;
          }
        }

        // 电网优先，电池优先，特殊处理参数
        if(fieldParamConfig[radio]){
          let obj = {};
          fieldParamConfig[radio].forEach((item)=>{
            obj[item] = this.formData[item];
          });
          res.jsonValue = obj;
          if(res.jsonValue['battery_priority_set_timeList']){
            res.jsonValue['timeList'] = getHasValueTimeListItem(res.jsonValue['battery_priority_set_timeList']);
            delete res.jsonValue.battery_priority_set_timeList;
          } 
          if(res.jsonValue['grid_priority_set_timeList']){
            res.jsonValue['timeList'] = getHasValueTimeListItem(res.jsonValue['grid_priority_set_timeList']);
            delete res.jsonValue.grid_priority_set_timeList;
          } 
          if(res.jsonValue['priority_timing_set_timeList']){
            res.jsonValue['timeList'] = getHasValueTimeListItem(res.jsonValue['priority_timing_set_timeList']);
            delete res.jsonValue.priority_timing_set_timeList;
          } 
        }

        function getHasValueTimeListItem(timeList){
          let list = [];
          timeList.forEach((item)=>{
            if(item.startTime && item.startTime != '' && item.endTime && item.endTime != '') list.push(item)
          });
          return list;
        }
        return res
      },
      //获取大量复杂参数转对象返回
      getLargeParams(sortList,formDataObj){
        let list = [];
        sortList.forEach((k)=>{
          if(['number','string'].includes(typeof formDataObj[k])){
            list.push(formDataObj[k]);
          }else if(['object'].includes(typeof formDataObj[k])){
            let arr = formDataObj[k];
            arr.forEach((item)=>{
              list.push(item['startTime']);
              list.push(item['endTime']);
              list.push(item['enable']);
            })
          }
        });
        let res = {};
        list.forEach((item,index)=>{
          res['param'+(index+1)] = item;
        });
        return res
      },
      // 删除时间段
      deleteHandleClick(index,row){
        this.formData.priority_timing_set_timeList.splice(index,1);
      },
      addTimeListItem(){
        if(this.formData.priority_timing_set_timeList.length >= 9){
          return this.$baseMessage(this.$t('XVfGqrfq_xmFAStzV_FWMyL'),'warning')
        }
        this.formData.priority_timing_set_timeList.push({startTime:"", endTime:"", enable:1,  dayType:0, priority: 0, chargeAndDischargePower:undefined,});
      },
      // 校验能量管理时间段之间是否交叉并集  this.formData.radio == 'priority_timing'
      isTimeCross(timeList){  
        let res = false;  
        let count = 0;   
        for (let index = 0; index < timeList.length; index++) {
          const element = timeList[index];
          if(element.startTime && element.startTime != '' && element.endTime && element.endTime != ''){
            count++;
            let A = {start:timeStringToTimestamp(element.startTime), end: timeStringToTimestamp(element.endTime)};
            if(loopCompare(timeList, A, index)){
              res = true;
                break;
            }
          }
        }
        if(count === 0) return;
        return res;
        /**
         * B 比较的对象
         * sort B对应的索引
         * */ 
        function loopCompare(timeList,B,sort){
          let res = false;
          for (let index = 0; index < timeList.length; index++) {
            const element = timeList[index];
            if(element.startTime && element.startTime != '' && element.endTime && element.endTime != '' && sort !== index){
              let A = {start:timeStringToTimestamp(element.startTime), end: timeStringToTimestamp(element.endTime)};
              if(isUnion(A,B)){//交集就退出循环
                res = true;
                break;
              }
            }
          }
          return res;
        }
      },
      // 双向数据绑定子组件主要值回写
      valueChangeFn(obj){
        // console.log(obj.formField,obj.value)
        this.formData[obj.formField] = obj.value;
      },
      getTxtByChargeAndDischargePower(val){
        if(!val || val == '') return '';
        return val > 0 ? this.$t('discharge') : this.$t('charge_n_ser')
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
@import './style.scss';
</style>