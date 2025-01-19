<template>
  <div>
    <div class="mg-10" >
              <el-form ref="elForm" :model="formData" :rules="rules" size="small" :label-width=" 'auto' " label-position="right" :inline="true" class="base-config-form">                               

                <!-- 
                  PF命令存储  pv_pf_cmd_memory_state
                  电网N线不使能 N_line_disabled
                  RRCR 使能  rrcr_enable
                  LoadFirst三相独立输出  load_first_control
                  功率采集器 power_harvester
                  SVG使能 svg_enable
                  -->
                                          
                    <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                    v-for="(item,index) in ['pv_pf_cmd_memory_state', 'N_line_disabled', 'rrcr_enable', 'load_first_control','power_harvester','svg_enable']"
                    :bigType="'advancedSetting'"
                    :key="item + '-' + index" :formDefault="formData[item]"
                      @valueChange="valueChangeFn" ></device-set-select>

                      <!-- 
                    市电压上限  pv_grid_voltage_high
                    市电压下限  pv_grid_voltage_low
                    市电频率上限 pv_grid_frequency_high
                    市电频率下限 pv_grid_frequency_low
                    设置PF值  pv_power_factor
                       -->
                       <device-set-input v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                    v-for="(item,index) in ['pv_grid_voltage_high', 'pv_grid_voltage_low', 'pv_grid_frequency_high', 'pv_grid_frequency_low', 'pv_power_factor',]"
                    :bigType="'advancedSetting'"
                    :key="item + '-' + index" :formDefault="formData[item]"
                      @valueChange="valueChangeFn" ></device-set-input>
                  

                  <!-- PU使能 -->
                  <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'pu_enable')" 
                    :bigType="'advancedSetting'"
                    :formDefault="formData.pu_enable"
                    @valueChange="valueChangeFn" >
                      <template v-if="formData.pu_enable === 1 ">
                        <el-col :span="5">
                          <el-form-item><el-button type="primary" :disabled="formData.radio != 'pu_enable' " size="small" @click="showPUChartsFn">
                            {{$t('aOiVBgPW_qWTOkBsc_ejoFN') }}
                          </el-button></el-form-item>
                        </el-col>
                        <el-col :span="24" v-show="showPUCharts">
                          <QVPUCharts :chartData="PUChartData" v-if="showPUCharts" :chartType="2" :key="QVPUChartsKey1"></QVPUCharts>
                        </el-col>
                      </template>
                      
                  </device-set-select>                
                     
                <el-collapse v-model="subcategoriesActiveNames" >

                  <!-- 干接点设置 sss -->
                  <el-collapse-item name="1"  
                  v-if="isRenderByKeyList(advancedRadioOptions,['dry_contact_function', 'dry_contact_opening_power_percentage', 'dry_contact_closing_power_percentage',])">
                      <template slot="title">
                        <b class="fs-16">{{ $t('byxelaRa_wrHTCHfm_xRdGC') }}</b>
                      </template>

                      <!-- dry_contact_function 干节接点功能"-->
                      <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'dry_contact_function')" 
                        :bigType="'advancedSetting'"
                        :formDefault="formData.pu_enable"
                        @valueChange="valueChangeFn" >                       
                      </device-set-select>          

                        <!-- 
                          dry_contact_opening_power_percentage：干接点开通功率百分比
                          dry_contact_closing_power_percentage：干接点关闭功率百分比
                        -->
                                                
                          <device-set-input v-for="(item,index) in ['dry_contact_opening_power_percentage', 'dry_contact_closing_power_percentage',]"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                          :bigType="'advancedSetting'"
                          :key="item + '-' + index" :formDefault="formData[item]"
                            @valueChange="valueChangeFn" ></device-set-input>
                       
                  
                      </el-collapse-item>
                   <!-- 干接点设置 eee -->

                  
                  <!-- 市电码参数设置 sss -->
                  <el-collapse-item name="2">
                    <template slot="title">
                      <b class="fs-16">{{ $t('sEpsENUF_TLJyTLjU_fenPu') }}</b>
                    </template>

                    <div class="radio-item" v-if="isRenderByKey(advancedRadioOptions,'pv_active_p')">
                        <el-row class="w-100">
                          <el-col :span="radioLabelColSpan2">
                            <el-form-item class="radio-form-item" label="">
                              <el-radio v-model="formData.radio" label="pv_active_p" >{{ $t('active_power') }}</el-radio>
                            </el-form-item>
                          </el-col>

                          <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'pv_active_p')['children'][0]" 
                          :mustRadio="false" 
                          :bigType="'advancedSetting'"
                          :formDefault="formData.pv_active_p_save" @valueChange="valueChangeFn" ></device-set-select>

                          <device-set-input v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'pv_active_p')['children'][1]" 
                          :mustRadio="false"
                          :formDefault="formData.pv_active_p_rate" @valueChange="valueChangeFn" ></device-set-input>

                        </el-row>
                      </div>            
                      
                      <div class="radio-item" v-if="isRenderByKey(advancedRadioOptions,'pv_reactive_p')">
                        <el-row class="w-100">
                          <el-col :span="radioLabelColSpan2">
                            <el-form-item class="radio-form-item" label="">
                              <el-radio v-model="formData.radio" label="pv_reactive_p" >{{ $t('reactive_power') }}</el-radio>
                            </el-form-item>
                          </el-col>
                          <!-- PFModel -->
                          <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'pv_reactive_p')['children'][0]" 
                          :mustRadio="false" 
                          :bigType="'advancedSetting'"
                          :formDefault="formData.pf_model" @valueChange="valueChangeFn" ></device-set-select>

                          <!-- <template :key="pv_reactive_p_children"> -->
                               <!-- 功率因素PF -->
                              <device-set-input v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'pv_reactive_p')['children'][1]" 
                              :mustRadio="false"
                              v-show="[0,1].includes(formData.pf_model)"
                              :formDefault="formData.pv_reactive_p_pf" @valueChange="valueChangeFn" :disabled="formData.pf_model === 0"></device-set-input>

                              <!-- 是否记忆存储 -->
                              <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'pv_reactive_p')['children'][2]" 
                              :mustRadio="false" 
                              :bigType="'advancedSetting'"
                              :formDefault="formData.pv_reactive_p_save" @valueChange="valueChangeFn" ></device-set-select>

                              <!-- 无功功率百分比 -->
                              <device-set-input v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'pv_reactive_p')['children'][3]" 
                              :mustRadio="false"
                              v-show="[4,5].includes(formData.pf_model)"
                              :formDefault="formData.pv_reactive_p_rate" @valueChange="valueChangeFn" ></device-set-input>

                              <!-- 无功功率设置值 -->
                              <device-set-input v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, 'pv_reactive_p')['children'][4]" 
                              :mustRadio="false"
                              v-show="[7].includes(formData.pf_model)"
                              :formDefault="formData.pv_reactive_p_value" @valueChange="valueChangeFn" ></device-set-input>
                          <!-- </template> -->

                         

                        </el-row>
                      </div>     
                      
                      <!-- 
                          qv_cut_out_high_pressure: Q (V)切出高压
                          qv_cut_into_high_pressure:  Q (V)切入高压
                          qv_cut_out_low_pressure: Q (V)切出低压
                          qv_cut_into_low_pressure:  Q (V)切入低压
                          qv_cut_extended_time : Q (V)延长时间
                          qv_cut_reactive_power_percentage: Q (V)无功百分比
                        -->
                                                  
                          <device-set-input  v-for="(item,index) in ['qv_cut_out_high_pressure', 'qv_cut_into_high_pressure','qv_cut_out_low_pressure','qv_cut_into_low_pressure','qv_cut_extended_time', 'qv_cut_reactive_power_percentage']"
                            v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                            :bigType="'advancedSetting'"
                            :key="item + '-' + index"
                            :formDefault="formData[item]"
                            @valueChange="valueChangeFn" >
                              
                            <!-- 最后一个寄存器右边添加qv曲线入口 -->
                            <template v-if="isRenderByKey(advancedRadioOptions,'qv_line') && item == getNoHideKey(advancedRadioOptions, ['qv_cut_out_high_pressure', 'qv_cut_into_high_pressure','qv_cut_out_low_pressure','qv_cut_into_low_pressure','qv_cut_extended_time', 'qv_cut_reactive_power_percentage'])">
                              <el-col :span="5">
                                <el-form-item><el-button type="primary"  size="small" @click="showQVChartsFn">{{$t('aOiVBgPW_qWTOkBsc_ejoFN') }}</el-button></el-form-item>
                              </el-col>
                              <el-col :span="24" v-show="showQVCharts">
                                <QVPUCharts :chartData="QVChartData" v-if="showQVCharts" :key="QVPUChartsKey2"></QVPUCharts>
                              </el-col>
                            </template>
                           
                          </device-set-input>
                        
                    
                  </el-collapse-item>
                   <!-- 市电码参数设置 eee -->

                   <!-- 需量管理/Peak Shaving sss -->
                  <el-collapse-item name="3"  
                  v-if="isRenderByKeyList(advancedRadioOptions,['demand_management_enable', 'demand_management_downstream_power_limit','demand_management_upstream_power_limit','peak_shaving_enable', 'peak_shaving_soc',])">
                      <template slot="title">
                        <b class="fs-16">{{ $t('KpWnwAur_KbcxbwCy_TjNbL') }}</b>
                      </template>

                      <!-- 
                        demand_management_enable: 需量管理使能
                        peak_shaving_enable:   Peak Shaving备电SOC使能
                      -->
                      <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                        v-for="(item,index) in ['demand_management_enable', 'peak_shaving_enable', ]"
                        :bigType="'advancedSetting'"
                        :key="item + '-' + index" :formDefault="formData[item]"
                          @valueChange="valueChangeFn" ></device-set-select>

                            <!-- 
                              peak_shaving_soc：Peak Shaving备电SOC
                            -->
                            <device-set-input v-for="(item,index) in ['peak_shaving_soc']"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                          :bigType="'advancedSetting'"
                          :key="item + '-' + index" :formDefault="formData[item]"
                            @valueChange="valueChangeFn" ></device-set-input>


                            <!--                           
                          demand_management_downstream_power_limit：需量管理顺流功率限值
                          demand_management_upstream_power_limit：需量管理逆流功率限值
                        -->
                        <template v-if=" !(formData.demand_management_enable === 0 && isOnRangeDtc(5600, 5603)) ">
                          <device-set-input v-for="(item,index) in ['demand_management_downstream_power_limit','demand_management_upstream_power_limit']"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                          :bigType="'advancedSetting'"
                          :key="item + '-' + index" :formDefault="formData[item]"
                            @valueChange="valueChangeFn" ></device-set-input>
                        </template>
                       
                  
                      </el-collapse-item>
                   <!-- 需量管理/Peak Shaving eee -->

                     <!-- 微网系统 sss -->
                  <el-collapse-item name="4"  
                  v-if="isRenderByKeyList(advancedRadioOptions,
                  ['gen_port_device_access_type', 'oil_engine_enable','meter2_enable',
                  'oil_engine_power', 'oil_engine_soc_when_on_start','oil_engine_soc_when_on_stop','warm_up_time','oil_engine_charge_power_limit','secondary_load_power_off_soc',
                  'ac_couple_enable','ac_couple_charge_start_soc','ac_couple_charge_stop_soc',])">
                      <template slot="title">
                        <b class="fs-16">{{ $t('fGbLIaJD_ZLWRPeSZ_Ocndf') }}</b>
                      </template>

                      <!-- 
                       'gen_port_device_access_type':GEN口设备接入类型,
                        'oil_engine_enable':油机使能,
                        meter2_enable:电表2使能
                      -->                     

                      <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                      v-for="(item,index) in ['gen_port_device_access_type', 'oil_engine_enable', 'meter2_enable']"
                      :bigType="'advancedSetting'"
                      :key="item + '-' + index" :formDefault="formData[item]"
                        @valueChange="valueChangeFn" ></device-set-select>

                        <!-- 
                       'oil_engine_power':油机额定功率,
                        'oil_engine_soc_when_on_start':离网下油机启动SOC,
                        oil_engine_soc_when_on_stop:离网下油机停止SOC
                        warm_up_time:热机时间
                        oil_engine_charge_power_limit:油机充电功率限值
                        secondary_load_power_off_soc: 二次负载下电SOC
                      -->     

                        <device-set-input v-for="(item,index) in ['oil_engine_power','oil_engine_soc_when_on_start', 'oil_engine_soc_when_on_stop', 'warm_up_time', 'oil_engine_charge_power_limit','secondary_load_power_off_soc']"
                        v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                        :bigType="'advancedSetting'"
                        :key="item + '-' + index" :formDefault="formData[item]"
                        @valueChange="valueChangeFn" ></device-set-input>

                        <!-- 
                       'ac_couple_enable':AC Couple使能,
                      -->                     

                      <device-set-select v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                      v-for="(item,index) in ['ac_couple_enable']"
                      :bigType="'advancedSetting'"
                      :key="item + '-' + index" :formDefault="formData[item]"
                        @valueChange="valueChangeFn" ></device-set-select>

                            <!--                           
                          ac_couple_charge_start_soc：AC Couple充电启动SOC
                          ac_couple_charge_stop_soc：AC Couple充电停止SOC
                        -->
                        <template v-if=" !(formData.ac_couple_enable === 0 && isOnRangeDtc(5600, 5603)) ">
                          <device-set-input v-for="(item,index) in ['ac_couple_charge_start_soc','ac_couple_charge_stop_soc']"
                          v-model="formData.radio" :registerConfig="getItemByListAndKey(advancedRadioOptions, item)" 
                          :bigType="'advancedSetting'"
                          :key="item + '-' + index" :formDefault="formData[item]"
                            @valueChange="valueChangeFn" ></device-set-input>
                        </template>
                       
                  
                      </el-collapse-item>
                   <!-- 微网系统 eee -->
    
                </el-collapse>

                
                   <!-- PF曲线自定义sss -->                  
                   <el-row class="w-100 mt-20 mb-20" v-if="isRenderByKey(advancedRadioOptions,'custom_pf_line')">
                      <el-col :span="radioLabelColSpan2">
                        <el-form-item class="radio-form-item" label="">
                          <el-radio v-model="formData.radio" :label="'custom_pf_line'">{{ $t('QHrjlwjQ_wEHlDLAU_KhTeN') }}</el-radio>
                        </el-form-item>
                      </el-col>  

                      <el-col :span="24">
                      <el-table
                        :data="formData.custom_pf_line_list"
                        stripe
                        :header-cell-style="tableStyleConfig['header-cell-style']"
                        :cell-style="tableStyleConfig['cell-style']"
                        size="mini"
                        style="width: 100%">                                  

                          <el-table-column
                            :label="$t('LrNcXeWt_xdMGqbXD_oILiq')"
                            width="200"
                            >
                            <template slot-scope="scope">
                              <div>{{ $t('yhDlpzXD_ApsdLRQK_oSqnO') +(scope.$index+1) }}</div>
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('zPaTPLgQ_VjOVHOdf_JwlFa')"
                            width="180px"
                            >
                            <template slot-scope="scope">
                                <el-form-item :prop="'custom_pf_line_list_percentage_'+ (scope.$index+1)" label="" class="w-100">
                                  <el-input-number v-model="scope.row.percentage" :placeholder="$t('input_hint')"  
                                    :min="0" 
                                    :max="255" 
                                    :controls="false" 
                                    :name="getMD5Id( 'custom_pf_line_list_percentage_'+ (scope.$index+1) )"
                                    style="width:120px"
                                    :disabled="formData.radio != 'custom_pf_line' "></el-input-number>
                                  
                                </el-form-item>                                
                            </template>
                          </el-table-column>

                          <el-table-column
                            :label="$t('power_factor')"
                            width="160px"
                            >
                            <template slot-scope="scope">
                                <el-form-item :prop="'custom_pf_line_list_powerFactor_'+ (scope.$index+1)" label="" class="w-100">
                                  <el-input-number v-model="scope.row.powerFactor" :placeholder="$t('input_hint')"  
                                    :min="0" 
                                    :max="65535" 
                                    :controls="false" 
                                    :name="getMD5Id( 'custom_pf_line_list_powerFactor_'+ (scope.$index+1) )"
                                    style="width:120px"
                                    :disabled="formData.radio != 'custom_pf_line' "></el-input-number>
                                  
                                </el-form-item>                                
                            </template>
                          </el-table-column>                        

                          <el-table-column
                            :label="$t('sVxDDKdL_vIuWHxsj_GSDFO')"
                            width="160px"
                            >
                            <template slot-scope="scope">
                              <el-form-item label="" :prop="'custom_pf_line_list_show_'+ (scope.$index+1)">
                                <el-select v-model="scope.row.show" :placeholder="$t('select_hint')" :disabled="formData.radio != 'custom_pf_line'" 
                                :id="getMD5Id( 'custom_pf_line_list_show_'+ (scope.$index+1) )">
                                  <el-option v-for="(item, index) in showOptions" :key="index" :label="item.label" :value="item.value"
                                    :disabled="item.disabled"></el-option>
                                </el-select>
                              </el-form-item>
                            </template>
                          </el-table-column>

                      </el-table>
                    </el-col>

                    </el-row>
                    <!-- PF曲线自定义eee -->        
                
                <div class="radio-item mt-5" v-if="isRenderByKey(advancedRadioOptions,'set_mult_reg')">                  
                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2">
                      <el-form-item class="radio-form-item" label="">
                        <el-radio v-model="formData.radio" :label="'set_mult_reg'">{{ $t('MrUZwOYO_xVrxtPYm_LujZq') }}</el-radio>
                      </el-form-item>
                    </el-col>    
                    <el-col :span="10">
                      <div class="w-100 flex-flex-start">
                        <el-form-item prop="advanced_setting_start_address" label="">
                          <el-input-number v-model="formData.advanced_setting_start_address" :placeholder="$t('input_hint')"  
                          :min="getNumberInputMin(advanced_setting_start_address_rule)" 
                           :max="getNumberInputMax(advanced_setting_start_address_rule)" 
                          :controls="false" 
                          :precision="0" 
                          :name="getMD5Id('advanced_setting_start_address')"
                          :id="getMD5Id('advanced_setting_start_address')"
                          style="width:100%"
                          :disabled="formData.radio != 'set_mult_reg' "></el-input-number>
                        </el-form-item>
                      </div>
                    </el-col>
                  </el-row>

                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label">{{ $t('GJoSvWvC_RYbdLVOg_WRHAZ') }}</span></el-col>  
                    <el-col :span="10">
                      <el-form-item prop="advanced_setting_end_address" label="">
                          <el-input-number v-model="formData.advanced_setting_end_address" :placeholder="$t('input_hint')"  
                          :min="getNumberInputMin(advanced_setting_end_address_rule)" 
                           :max="getNumberInputMax(advanced_setting_end_address_rule)" 
                          :controls="false" 
                          :precision="0" 
                          :name="getMD5Id('advanced_setting_end_address')"
                          :id="getMD5Id('advanced_setting_end_address')"
                          style="width:100%"
                          :disabled="formData.radio != 'set_mult_reg' "></el-input-number>
                        </el-form-item>
                        <!-- <el-form-item><el-button type="primary" :disabled="formData.radio != 'set_mult_reg' " size="small" @click="submitForm2">高级设置</el-button></el-form-item> -->
                        
                    </el-col>
                  </el-row>

                  <el-row class="w-100">
                    <el-col :span="radioLabelColSpan2" class="pl-25"><span class="time-form-label el-hidden">{{ $t('hJwMVmXu_ukoRyfJz_PsNoC') }}</span></el-col>  
                    <el-col :span="10">
                      <el-form-item prop="advanced_setting_read_value" label="">
                        <el-input type="textarea" v-model="formData.advanced_setting_read_value" :rows="3" :disabled="formData.radio != 'set_mult_reg' "></el-input>
                      </el-form-item>
                    </el-col>
                  </el-row>
                </div>

              </el-form>

            </div>
  </div>
</template>

<script>
// 
  import deviceSetInput from '@/views/plantManagement/deviceSet/components/deviceSetInput'
  import deviceSetSelect from '@/views/plantManagement/deviceSet/components/deviceSetSelect'
  import QVPUCharts from '@/views/plantManagement/deviceSet/components/QVPUCharts'
  import {advancedSettingMixins} from '@/views/plantManagement/deviceSet/form/mixinModule/advancedSetting'

  import { mixins  } from './form-mixins'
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
        QVChartData:[],
        PUChartData:[],
        QVPUChartsKey1:+new Date() + '_QVPUChartsKey1',
        QVPUChartsKey2:+new Date() + '_QVPUChartsKey2',
        isRead:false,//是否读取
        showPUCharts:false,//是否显示PU曲线
        showQVCharts:false,//是否显示QV曲线
        subcategoriesActiveNames:['1','2','3','4'],//通用子分类 标识        
        formData:{
          radio: undefined,         

          // 有功功率
          pv_active_p_rate:undefined,//有功功率百分比
          pv_active_p_save:0,//有功功率是否记忆（存储）

           // 无功功率
           pf_model:undefined,//无功功率PF model
           pv_reactive_p_pf:undefined,//功率因素
           pv_reactive_p_save:0,//无功功率是否记忆（存储）
          pv_reactive_p_rate:undefined,//无功功率百分比
          pv_reactive_p_value:undefined,//无功设置值

          

          reactive_power_PFModel:4,//无功功率-感性容性
          reactive_power_percentage:100,//无功功率-百分比
          
          advanced_setting_start_address:undefined,//高级设置--开始地址
          advanced_setting_end_address:undefined,//高级设置--结束地址
          advanced_setting_read_value:undefined,//高级设置--读取到的值
          custom_pf_line_list:[//自定义pf曲线设置
              {percentage:undefined, powerFactor:undefined, show:1, id:1},
              {percentage:undefined, powerFactor:undefined, show:1, id:2},
              {percentage:undefined, powerFactor:undefined, show:1, id:3},
              {percentage:undefined, powerFactor:undefined, show:1, id:4},
          ],      
        },
        pv_reactive_p_children:(+new Date())+'_pv_reactive_p_children',
        // 配置传递到服务器的id和对应项字段
       
        active_power_percentage_rule:{...commonPPRule},
        reactive_power_percentage_rule:{...commonPPRule},
        city_voltage_upper_limit_rule:{min:10, max:60000, containMin:true,containMax:false, unit:'V', magnification:0.1, verify:true,},
        city_voltage_lower_limit_rule:{min:10, max:60000, containMin:true,containMax:false, unit:'V', magnification:0.1, verify:true,},
        PF_value_rule:{min:-1, max:1, containMin:true,containMax:true, unit:'', magnification:1, verify:true,},
        advanced_setting_start_address_rule:{min:0, max:65535, containMin:true,containMax:true, unit:'', magnification:1, verify:true,},
        advanced_setting_end_address_rule:{min:0, max:65535, containMin:true,containMax:true, unit:'', magnification:1, verify:true,},
      }
    },
    components:{deviceSetInput, deviceSetSelect, QVPUCharts},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    inject: ['superParams'],//父组件提供参数
    props:{}, 
    computed:{
         
      rules(){
        let _this = this;
        let advanced_setting_ver = [{
            required: this.formData.radio == 'set_mult_reg',
            message: this.$t('common.notNull'),
            trigger: 'change'
          }];
        let advanced_setting_ver_value = [{
            required: this.formData.radio == 'set_mult_reg' && !this.isRead,
            message:  this.isRead ? this.$t('oAIMrWsT_pHuJthsS_yBAFO') : this.$t('TMyLQiTu_NczlXjgd_CXiEi'),
            trigger: 'change'
          }];

          let ruleRes = {
            advanced_setting_start_address:advanced_setting_ver,
            advanced_setting_end_address:advanced_setting_ver,
            advanced_setting_read_value:advanced_setting_ver_value,
            // 无功功率百分比，存储
            pf_model: this.getNotNullRuleBykey('pv_reactive_p'),
            pv_reactive_p_pf: this.getNotNullRuleBykey('pv_reactive_p', ![0,1].includes(this.formData.pf_model) ),//formData.pf_model为1才验证
            pv_reactive_p_rate: this.getNotNullRuleBykey('pv_reactive_p', ![4,5].includes(this.formData.pf_model)),
            // pv_reactive_p_save: this.getNotNullRuleBykey('pv_reactive_p'),
            pv_reactive_p_value:this.getNotNullRuleBykey('pv_reactive_p',![7].includes(this.formData.pf_model)),
            // 有功功率百分比，存储
            pv_active_p_rate: this.getNotNullRuleBykey('pv_active_p'),
            pv_active_p_save: this.getNotNullRuleBykey('pv_active_p'),
            
          }
          //校验不为空的key 规则
        let commonNotNullRuleKey = [].concat(Object.keys(advancedSettingMixins.formData));

        let commonNotNullRule = this.getCommonNotNullRule(commonNotNullRuleKey);

        // 自定义PF曲线不能空的规则
        const registerListSetNotNullValidRule = function(rule, value, callback){
          //custom_pf_line_list_show_
          if(_this.formData.radio == 'custom_pf_line'){
            let f = rule.field;
            let ss = 'custom_pf_line_list_';
            if(f.indexOf(ss) >= 0){//时间段的
              let propAndSort = f.slice(ss.length);
              let aPropAndSort = propAndSort.split('_'); 
              let timeValue = _this.formData.custom_pf_line_list[aPropAndSort[1]*1-1][aPropAndSort[0]];
              if(timeValue === undefined ){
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
        const notNullValidRule3 = [
            {
              required: true,
              validator:registerListSetNotNullValidRule,
              trigger: 'change'
            },
        ];
        //动态生成自定义PF曲线段规则         
        function registerListRule(){
          let energyManagementTimeListRule = {};       
          let len = 9;
          // {percentage:"", powerFactor:undefined, show:undefined, id:1},
          for (let index = 1; index <= len; index++) {
            energyManagementTimeListRule[ 'custom_pf_line_list_percentage_'+index ] = notNullValidRule3
            energyManagementTimeListRule[ 'custom_pf_line_list_powerFactor_'+index ] = notNullValidRule3
            // energyManagementTimeListRule[ 'custom_pf_line_list_show_'+index ] = notNullValidRule3
          }
          return energyManagementTimeListRule
        }

        return {
          ...ruleRes, 
          ...commonNotNullRule, 
          ...registerListRule(),
        };

       
      },
    },   
    watch:{},
    created(){
      // 更新引入表单配置的模块
      this.updateModule(8);
      this.formData = {...this.formData,...advancedSettingMixins.formData};
    },
    mounted(){
     
    },
    methods:{
      submitForm2(){
        this.superParams.onSubmitFn();
      },
      submitForm() {     
        this.$refs['elForm'].validate(valid => {
          if (!valid) return;
          this.setDeviceParam()
          // TODO 提交表单
        })
      },
      resetForm() {
        this.$refs['elForm'].resetFields()
      },
      //向父组件发送设置参数
      setDeviceParam(){
        let param = this.getSubmitData();
        if(param.type == "pv_reactive_p"){//针对无功功率设置，参数未定义则转化空
          for(let key in param.jsonValue){
            param.jsonValue[key] = (param.jsonValue[key] === undefined ? '' : param.jsonValue[key])
          }
        }
       
        this.$emit('setDeviceParam', param)
      },
      //回写表单
      blackWriteForm(data){
        let oItem = this.getItemByListAndKey(this.advancedRadioOptions, this.formData.radio);
        if(this.formData.radio == 'set_mult_reg'){//高级设置
          // this.formData.advanced_setting_start_address = data.startReg;
          // this.formData.advanced_setting_end_address = data.endReg;
          this.formData.advanced_setting_read_value = data;
        }
        else if(this.formData.radio == 'custom_pf_line'){//自定义PF
          data.custom_pf_line_list.forEach((item)=>{
            item.show = item.show*1
          });
          this.formData.custom_pf_line_list = data.custom_pf_line_list;
        }
        else if(this.formData.radio == 'pu_enable'){
          if(typeof data == 'object'){
            this.PUChartData = data;
            this.QVPUChartsKey1 = (+new Date() + '_QVPUChartsKey1');
            console.info('请求pu曲线数据', data)
          }else{
            this.formData[this.formData.radio] = data;
          }
        }
        else if(this.formData.radio == 'qv_enable'){
          if(typeof data == 'object'){
            this.QVChartData = data;
            this.QVPUChartsKey2 = (+new Date() + '_QVPUChartsKey2');
            console.info('请求qv曲线数据', data)
          }else{
            this.formData[this.formData.radio] = data;
          }
        }
        else{
          this.formData[this.formData.radio] = data;
          if(oItem.children){//单个key，多个值的回写
            oItem.children.forEach((item)=>{
              if(item.internalFormField){
                this.formData[item.internalFormField] = data[item.internalFormField]
              }             
            });
          }
        }
      
      },
      getSubmitData(){   
        // 电网优先，电池优先，负载优先特殊处理参数配置        
        let fieldParamConfig = {
          "custom_pf_line":["custom_pf_line_list"]
        }
        let res = {};     
        let list = this.advancedRadioOptions.filter((item)=>{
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

        if(radio == "set_mult_reg"){//高级设置
          res.jsonValue = {startReg: this.formData.advanced_setting_start_address, endReg: this.formData.advanced_setting_end_address, value:this.formData.advanced_setting_read_value}
        }
        // else if(radio == "pv_reactive_p_rate"){//无功功率
        //   res.jsonValue = {param2: this.formData.reactive_power_PFModel, param1: this.formData.reactive_power_percentage};
        // }
        // else if(radio == 'pv_active_p'){//有功功率
        //   res.jsonValue = {param1:this.formData.pv_active_p_save, param2: this.formData.pv_active_p_rate};
        // }
        // else if(radio == 'pv_reactive_p'){//无功功率
        //   res.jsonValue = {param1:this.formData.pf_model, param2:this.formData.pv_reactive_p_save, param3: this.formData.pv_reactive_p_rate};
        // }

         // 自定义PF曲线
         if(fieldParamConfig[radio]){
          let obj = {};
          fieldParamConfig[radio].forEach((item)=>{
            obj[item] = this.formData[item];
          });
          res.jsonValue = obj;
         
        }

        return res
      },
      //显示PU曲线
      showPUChartsFn(){
        this.showPUCharts = true;
        this.superParams.todoCommonRead({type:'pu_curve'});
        // this.$emit('setDeviceParam', this.getSubmitData())
      },
      //显示QV曲线
      showQVChartsFn(){
        this.showQVCharts = true;
        this.superParams.todoCommonRead({type:'qv_curve'});
      },
      // 双向数据绑定子组件主要值回写
      valueChangeFn(obj){
        // console.log(obj,"................")        
        this.formData[obj.formField] = obj.value;
        if(obj.formField = 'pf_model') {
          if(obj.value === 0) this.$set(this.formData,'pv_reactive_p_pf',1);
          //清除表单验证  //clearValidate
          // if(this.$refs['elForm']) this.$refs['elForm'].clearValidate(['pv_reactive_p_pf','pv_reactive_p_rate','pv_reactive_p_value'])                      
        }
       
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