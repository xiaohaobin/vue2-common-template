<template>
  <div class="index-container bg-img-full" v-resize="getScreenHeight" :class="{ 'index-container-bg': isHover }">
    <div class="index-main index-select flex-flex-column" v-if="plantList.length === 0 || datalogCount === 0 || deviceCount === 0">
      <el-select class="select-box" v-model="plantId" @change="selectChange" :placeholder="$t('gkOgteYa_rJQvJrZR_cAdkr')">
        <el-option v-for="(val, key) in plantList" :key="key" :label="val.plantName" :value="val.id"></el-option>
      </el-select>
      <!-- 异常场景 -->
      <overviewError :currPlantId="plantId" :plantList="plantList" :datalogCount="datalogCount" :deviceCount="deviceCount"></overviewError>
    </div>
    <div class="index-main flex-space-between" v-else>
      <div class="index-list flex-flex-column">
        <div class="index-list-item" v-for="item in cardList" :key="item.type" :class="{ 'index-list-none': !item.isShow }">
          <!-- 新小卡片样式 -->
          <card-item v-if="item.isShow" :card-obj="item"></card-item>
          <!-- 旧小卡片样式 -->
          <!-- <card-list v-if="item.isShow" :card-obj="item" @handleClick="handleClick" /> -->
        </div>
      </div>
      <div class="index-content" v-resize="getMaxHeight">
        <!-- 3D\2D场景 -->
        <div class="index-content-main" v-if="cardType === 0">
          <div class="nav">
            <div class="nav-left">
              <el-alert
                class="nav-tip"
                :type="datalogCount > 1 ? 'warning' : 'error'"
                show-icon
                :title="cardTip"
                :class="{ 'nav-w450': isW450 }"
                v-if="cardType === 0 && cardTip"
              ></el-alert>
            </div>
            <div class="nav-right flex-function">
              <!-- 刷新 -->
              <svg class="iconpark-icon icon-scale" @click="onRefresh"><use href="#shuaxin"></use></svg>
              <!-- 切换3D/2D场景 -->
              <div class="nav-btn flex-center">
                <span :class="{ 'is-active': isThree }" @click="handleSwitch">3D</span>
                <span :class="{ 'is-active': !isThree }" @click="handleSwitch">2D</span>
              </div>
              <!-- 选择电站 -->
              <el-select class="nav-select" v-model="plantId" @change="selectChange">
                <el-option v-for="(val, key) in plantList" :key="key" :label="val.plantName" :value="val.id"></el-option>
              </el-select>
            </div>
          </div>

          <div class="plant">
            <!-- 打开电站详情 -->
            <div class="plant-show bg-img-full flex-center-middle" v-if="!isPlant" @click="handlePlant">
              <svg class="iconpark-icon icon"><use href="#biaogewendang-e65nemo1"></use></svg>
            </div>
            <transition name="width-anim">
              <div class="plant-detail" :class="slideClass">
                <div class="plant-box">
                  <div class="plant-close bg-img-full flex-center-middle" v-if="isPlant" @click="handlePlant">
                    <svg class="iconpark-icon icon"><use href="#xiangyoujiantou"></use></svg>
                  </div>
                  <div class="plant-top flex-center-middle">
                    <div
                      class="plant-house bg-img-full"
                      :style="{
                        'background-image': 'url(' + plantImg + ')',
                      }"
                    ></div>
                    <span>{{ plantInfo.plantName }}</span>
                  </div>
                  <div class="plant-list mb-10" v-for="(item, index) in plantInfoList" :key="index">
                    <span class="label mr-5">{{ item.label }}:</span>
                    <span class="value" v-if="item.unit">{{ item.value }} {{ 'W' }}</span>
                    <span class="value" v-else>{{ item.value ? item.value : '--' }}</span>
                  </div>
                </div>
              </div>
            </transition>
          </div>

          <energy-map class="animate__fadeInUp" v-if="isThree" :currentFlowData="currentFlowData" />
          <energy-topology class="animate__fadeInUp" v-if="!isThree" :currentFlowData="currentFlowData" />
        </div>
        <!-- 光伏发电 -->
        <photovoltaics-card
          class="index-content-main animate__fadeInUp"
          v-if="cardType === 1"
          :cardTitle="cardTitle"
          :cardType="cardType"
          @handleClose="handleClose"
        />
        <!-- 电池 -->
        <battery-card
          class="index-content-main animate__fadeInUp"
          v-if="cardType === 2"
          :cardTitle="cardTitle"
          :cardType="cardType"
          @handleClose="handleClose"
        />
        <!-- 负载消耗 -->
        <pay-load-card
          class="index-content-main animate__fadeInUp"
          v-if="cardType === 3"
          :cardTitle="cardTitle"
          :cardType="cardType"
          @handleClose="handleClose"
        />
        <!-- 电网 -->
        <grid-card
          class="index-content-main animate__fadeInUp"
          v-if="cardType === 4"
          :cardTitle="cardTitle"
          :cardType="cardType"
          @handleClose="handleClose"
        />
        <!-- 天气 -->
        <weather-card
          class="index-content-main animate__fadeInUp"
          v-if="cardType === 5"
          :weatherArr="weatherData"
          :cardTitle="cardTitle"
          :cardType="cardType"
          @handleClose="handleClose"
        />
        <!-- 参数对比 -->
        <compare-card
          class="index-content-main animate__fadeInUp"
          v-if="cardType === 6"
          :cardTitle="cardTitle"
          :cardType="cardType"
          @handleClose="handleClose"
        />
        <!-- 光伏收益 -->
        <income-card
          class="index-content-main animate__fadeInUp"
          v-if="cardType === 7"
          :cardTitle="cardTitle"
          :cardType="cardType"
          :hasStorageInCome="hasStorageInCome"
          :incomeUnit="incomeUnit"
          @handleClose="handleClose"
        />
      </div>
    </div>
  </div>
</template>

<script>
  import cardItem from './components/cardItem/index.vue'
  import cardList from '@/views/index/components/card/cardList'
  import energyMap from '@/views/index/components/energyMap/index'
  import energyTopology from '@/views/index/components/energyTopology/index'
  import photovoltaicsCard from '@/views/index/components/photovoltaicsCard/index'
  import batteryCard from '@/views/index/components/batteryCard/index'
  import payLoadCard from '@/views/index/components/payLoadCard/index'
  import gridCard from '@/views/index/components/gridCard/index'
  import weatherCard from '@/views/index/components/weatherCard/index'
  import compareCard from '@/views/index/components/compareCard/index'
  import incomeCard from '@/views/index/components/incomeCard/index'
  import overviewError from '@/views/index/components/overviewError/index'
  import { mapActions } from 'vuex'
  import { getOverview, getWeatherData } from '@/api/overview.js'
  import { getPlantBasicList, getPlantById } from '@/api/plant.js'
  import localPlantImg from '@/assets/overview/plant-house.png'

  export default {
    name: 'Index',
    components: {
      cardItem,
      cardList,
      energyMap,
      energyTopology,
      photovoltaicsCard,
      batteryCard,
      payLoadCard,
      gridCard,
      weatherCard,
      compareCard,
      incomeCard,
      overviewError,
    },
    data() {
      return {
        plantId: undefined, // 电站id
        plantList: [], // 电站列表
        plantInfo: {}, // 电站信息
        datalogCount: 0, // 采集器数量
        deviceCount: 0, // 逆变器数量
        ammeterCount: 0, // 电表数量
        cardList: [
          {
            type: 1,
            id: 'pvCard',
            title: this.$t('wjd_Photovoltaics_n_ser'), //光伏发电
            img: 'img-pv',
            isShow: true,
            isFocus: false,
            data: [
              {
                id: 'todayEnergy',
                title: this.$t('power_generation_today_n_ser'), //今日发电
                value: 0,
                unit: 'kWh',
              },
              {
                id: 'totalEnergy',
                title: this.$t('total_the_energy'), //累计发电
                value: 0,
                unit: 'kWh',
              },
              {
                id: 'ppv',
                title: this.$t('tmtBCpsl_TyVpKiuM_ZWHOP'), //实时功率
                value: 0,
                unit: 'W',
              },
            ],
            btnList: [],
          },
          {
            type: 2,
            id: 'batteryCard',
            title: this.$t('battery_n_ser'), //电池
            img: 'img-bat',
            isShow: true,
            isFocus: false,
            data: [],
            btnList: [
              {
                id: 'charge',
                label: this.$t('charge'), //充电
                isActive: true,
                isOpen: true,
                data: [
                  {
                    id: 'chargeToday',
                    title: this.$t('PTcBSCfX_WlhOrDqf_ybOsW'), //今日充电
                    value: 0,
                    unit: 'kWh',
                  },
                  {
                    id: 'chargeTotal',
                    title: this.$t('lhbyBWMa_HDrktmWg_aDjgT'), //累计充电
                    value: 0,
                    unit: 'kWh',
                  },
                  {
                    id: 'batteryPower',
                    title: this.$t('charge_power_rate_n_ser'), //充电功率
                    value: 0,
                    unit: 'W',
                  },
                ],
              },
              {
                id: 'discharge',
                label: this.$t('discharge'), //放电
                isActive: false,
                isOpen: true,
                data: [
                  {
                    id: 'dischargeToday',
                    title: this.$t('cDzQevQj_LfZKlcdb_ILzoK'), //今日放电
                    value: 0,
                    unit: 'kWh',
                  },
                  {
                    id: 'dischargeToTal',
                    title: this.$t('hygPzaif_ALiXTtRm_hYYMM'), //累计放电
                    value: 0,
                    unit: 'kWh',
                  },
                  {
                    id: 'batteryPower',
                    title: this.$t('discharge_power_rate_n_ser'), //放电功率
                    value: 0,
                    unit: 'W',
                  },
                ],
              },
            ],
          },
          {
            type: 3,
            id: 'payLoadCard',
            title: this.$t('jDlGCvRL_hEwZqHBk_yNgGj'), //负载消耗
            img: '',
            isShow: true,
            isFocus: false,
            data: [
              {
                id: 'consumptionToday',
                title: this.$t('ziUHSlbE_UgwKSqsb_EWBxG'), //今日消耗
                value: 0,
                unit: 'kWh',
              },
              {
                id: 'eselfToday',
                title: this.$t('cdz_Spontaneous_use_n_ser'), //自发自用
                value: 0,
                unit: 'kWh',
              },
              {
                id: 'powerFromTheGrid',
                title: this.$t('wjd_Imported_From_Grid_n_ser'), //电网取电
                value: 0,
                unit: 'kWh',
              },
            ],
            btnList: [],
          },
          {
            type: 4,
            id: 'gridCard',
            title: this.$t('GKgcvHeO_gXWVDKjz_eaVNr'), //电网
            img: 'img-grid',
            isShow: true,
            isFocus: false,
            data: [],
            btnList: [
              {
                id: 'positiveActiveEnergy',
                label: this.$t('evmSnOgu_pOCGKNfa_xUJMQ'), //取电
                isActive: true,
                isOpen: true,
                data: [
                  {
                    id: 'positiveActiveTodayEnergy',
                    title: this.$t('UHTgxWth_ADlDAByw_bdDpb'), //今日取电
                    value: 0,
                    unit: 'kWh',
                  },
                  {
                    id: 'positiveActiveTotalEnergy',
                    title: this.$t('sBapXcPA_mSJRshez_XYBkj'), //累计取电
                    value: 0,
                    unit: 'kWh',
                  },
                  {
                    id: 'power',
                    title: this.$t('hhx_Imported_Power_n_ser'), //取电功率
                    value: 0,
                    unit: 'W',
                  },
                ],
              },
              {
                id: 'reverseActiveEnergy',
                label: this.$t('CkHaVujT_DWMmvTXb_DJDNQ'), //馈电
                isActive: false,
                isOpen: true,
                data: [
                  {
                    id: 'reverseActiveTodayEnergy',
                    title: this.$t('QAxslwQY_fSAuWhsB_KCXaM'), //今日馈电
                    value: 0,
                    unit: 'kWh',
                  },
                  {
                    id: 'reverseActiveTotalEnergy',
                    title: this.$t('MNEdUzno_csTAgRGU_TIGiR'), //累计馈电
                    value: 0,
                    unit: 'kWh',
                  },
                  {
                    id: 'power',
                    title: this.$t('hhx_Exported_Power_n_ser'), //馈电功率
                    value: 0,
                    unit: 'W',
                  },
                ],
              },
            ],
          },
          {
            type: 5,
            id: 'weatherCard',
            title: this.$t('ZJnhfeqq_vQfrxGoX_DzFRT'), //天气
            img: '',
            isShow: true,
            isFocus: false,
            list: [],
            data: [],
            btnList: [],
          },
          {
            type: 6,
            id: 'paramCompareCard',
            title: this.$t('parameter_comparison_n_ser'), //'参数对比',
            img: 'img-params',
            isShow: true,
            isFocus: false,
            data: [
              {
                id: 'ppv',
                title: this.$t('PV_power_FHH_n_ser'), //'光伏功率',
                value: 0,
                unit: 'W',
              },
              {
                id: 'pac',
                title: this.$t('Inverter_Output_Power_n_ser'), //'逆变器输出功率',
                value: 0,
                unit: 'W',
              },
            ],
            btnList: [],
          },
          {
            type: 7,
            id: 'inComeCard',
            title: this.$t('income_n_ser'), //'收益',
            img: 'img-income',
            isShow: true,
            isFocus: false,
            data: [],
            btnList: [
              {
                id: 'pvIncome',
                label: this.$t('aWDujPZs_SURapbYj_ENcZf'), //'光伏收益',
                isActive: true,
                isOpen: true,
                data: [
                  {
                    id: 'todayInCome',
                    title: this.$t('income_today_n_ser'), //'今日收益',
                    value: 0,
                    unit: '¥',
                  },
                  {
                    id: 'totalInCome',
                    title: this.$t('income_total_n_ser'), //'累计收益',
                    value: 0,
                    unit: '¥',
                  },
                ],
              },
              {
                id: 'hasStorageInCome',
                label: this.$t('NygkzlBn_wxSlsGOD_RoOXN'), //'储能收益',
                isActive: false,
                isOpen: true,
                data: [
                  {
                    id: 'todayStorageInCome',
                    title: this.$t('income_today_n_ser'), //'今日收益',
                    value: 0,
                    unit: '¥',
                  },
                  {
                    id: 'totalStorageInCome',
                    title: this.$t('income_total_n_ser'), //'累计收益',
                    value: 0,
                    unit: '¥',
                  },
                ],
              },
            ],
          },
        ], // 卡片列表
        weatherMinMax: [
          {
            title: this.$t('EZpgisAm_ZmOItudB_UbXdQ'), //'最低温度',
            value: 0,
            unit: '°C',
          },
          {
            title: this.$t('qnmpagqa_dKhHyjXY_LLzfQ'), //'最高温度',
            value: 0,
            unit: '°C',
          },
        ], // 最大最小温度
        weatherData: {}, // 最近7天天气
        cardTitle: '', // 卡片展开标题
        cardType: 0, // 卡片展开类型
        isW450: false, // 提示框宽度
        maxHeight: 0, // 卡片列表区域高度
        isThree: true, // 是否展示3D
        // 能流数据（通用）
        currentFlowData: {
          isInvFault: 0, // 逆变器故障 0正常1报警
          isBatFault: 0, // 电池故障 0正常1报警
          plantStatus: 0, // 电站状态 0离线1在线2报警

          chargePile: true, // 充电桩
          building: true, //负载消耗
          panel: true, // 光伏组件
          inverter: true, // 逆变器
          battery: true, //电池
          groboost: true, // groboost
          oilEngine: true, // 油机
          powerGrid: true, // 电网

          //充电桩数据
          chargePileData: {
            title: this.$t('cdp_Charging_pile_n_ser'), //充电桩
            label: this.$t('charge_power_rate_n_ser'), //充电功率
            value: 0, //默认：逆变器-->充电桩, 功率为0：置灰
          },
          //负载消耗数据
          buildingData: {
            title1: this.$t('batch_other_n_ser'), //其他
            title: this.$t('lyl_load_n_ser'), //负载
            label: this.$t('hhx_Power_of_Load_n_ser'), //负载功率
            value: 0, //默认：逆变器-->负载, 功率为0：置灰
          },
          //光伏组件数据
          panelData: {
            title: 'PV', //PV
            label: this.$t('PV_power_FHH_n_ser'), //光伏功率
            value: 0, //默认：光伏组件-->逆变器, 功率为0：置灰
            isFocus: false, //鼠标是否移入
            data: [],
            list: [
              {
                id: 'deviceCount',
                label: this.$t('hj_device_data_n_ser'), //'设备数据',
              },
              {
                id: 'power',
                label: this.$t('PV_power_FHH_n_ser'), //'光伏功率',
              },
              {
                id: 'totalEnergy',
                label: this.$t('total_the_energy'), //'累计发电',
              },
            ],
          },
          // 逆变器数据
          inverterData: {
            title: this.$t('inverter'), // 逆变器
            status: 1, // 1发电，2离线，3故障
            lost: false, // 连接状态
            isFocus: false, // 鼠标是否移入
            data: [], // 逆变器序列号列表数据
            list: [
              {
                id: 'number',
                label: this.$t('number_n_ser'), //'序号',
              },
              {
                id: 'lost',
                label: this.$t('connection_status_n_ser'), //'连接状态',
              },
              {
                id: 'serialNum',
                label: this.$t('sn_n_ser'), //'序列号',
              },
              {
                id: 'workModeDesc',
                label: this.$t('fvdwyrpe_mPjXcofH_qvrXW'), //'运行模式',
              },
            ],
          },
          // 电池数据
          batteryData: {
            title: this.$t('battery'), // 电池
            label: this.$t('discharge_power_rate_n_ser'), // 放电功率or充电功率
            value: 0,
            batteryIn: true, // true：放电，false：充电，功率为0：置灰
            isFocus: false, // 鼠标是否移入
            data: [], // 电池序列号列表数据
            list: [
              {
                id: 'number',
                label: this.$t('number_n_ser'), //'序号',
              },
              {
                id: 'chargePower',
                label: this.$t('charge_power_rate_n_ser'), //'充电功率',
              },
              {
                id: 'dischargePower',
                label: this.$t('discharge_power_rate_n_ser'), //'放电功率',
              },
              {
                id: 'serialNum',
                label: this.$t('sn_n_ser'), //'序列号',
              },
              {
                id: 'soc',
                label: 'SOC',
              },
            ],
          },
          // groboost数据
          groboostData: {
            title: 'groboost', // groboost
            label: this.$t('power_n_ser'), // 功率
            value: 0, // 默认：逆变器-->groboost, 功率为0：置灰
          },
          // 油机数据
          oilEngineData: {
            title: this.$t('DAwCqOaP_QowkqYaZ_yTZJx'), // 油机
            label: this.$t('power_n_ser'), // 功率
            value: 0, // 默认：逆变器-->油机, 功率为0：置灰
          },
          // 电网数据
          powerGridData: {
            title: this.$t('GKgcvHeO_gXWVDKjz_eaVNr'), // 电网
            label: this.$t('hhx_Imported_Power_n_ser'), // 取电功率or馈电功率
            value: 0,
            gridIn: true, // true：取电，false：馈电，功率为0：置灰
          },
        },
        // 电站详情列表
        plantInfoList: [
          {
            id: 'id',
            label: this.$t('number_n_ser'), //'序号',
            value: '',
          },
          {
            id: 'country',
            label: this.$t('country_n_ser'), // '国家',
            value: '',
          },
          {
            id: 'city',
            label: this.$t('city_n_ser'), //'城市',
            value: '',
          },
          {
            id: 'timezone',
            label: this.$t('time_zone'), //'时区',
            value: '',
          },
          {
            id: 'creatDate',
            label: this.$t('data_construction_n_ser'), //'安装日期',
            value: '',
          },
          {
            id: 'nominalPower',
            label: this.$t('qeezdJvf_aKutdoUy_CCyWJ'), //'电站系统容量',
            value: '',
            unit: 'W',
          },
        ],
        isPlant: false, // 是否展示电站详情
        slideClass: '', // 默认动画
        hasStorageInCome: false, //是否开启了智能调度
        incomeUnit: '¥', //货币单位
      }
    },
    computed: {
      // 异常提示词
      cardTip() {
        let text = ''
        if (this.datalogCount > 1) {
          text = this.$t('nBOobNZy_NkLYvmVI_PBZvM') //'电站添加多个采集器，如果非纯光伏系统，数据计算会存在错误，请创建新的电站。'
          return text
        }
        if (this.ammeterCount === 0) {
          text = this.$t('fmrOxvtq_GmdGyyKP_AICTi') //'请检查是否正确安装了电表。没有电表数据，Server无法展示电网及负载的功率流向。'
          return text
        }
      },
      // 导航栏是否隐藏
      isHover() {
        return this.cardType === 0 && this.isThree && this.plantList.length !== 0 && this.datalogCount !== 0 && this.deviceCount !== 0
      },
    },
    watch: {
      // 当前展示卡片类型
      cardType: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          this.cardList.forEach((i) => {
            i.isFocus = newVal === i.type
          })
          this.$baseEventBus.$emit('handleCardType', newVal, this.isThree)
          newVal !== 0 && (this.slideClass = '')
        },
        immediate: true,
      },
      // 电站Id改变
      plantId: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          this.handleClose(newVal)
        },
        immediate: true,
      },
      // 电站信息
      plantInfo: {
        handler(newVal, oldVal) {
          if (newVal === oldVal) return
          this.plantImg = this.plantInfo.plantImageName ? this.plantInfo.plantImageName : localPlantImg
          this.$utils.updateValues(this.plantInfoList, newVal)
        },
        immediate: true,
      },
      plantList: {
        handler(newVal, oldVal) {
          this.handleError()
        },
        immediate: true,
      },
      datalogCount: {
        handler(newVal, oldVal) {
          this.handleError()
        },
        immediate: true,
      },
      deviceCount: {
        handler(newVal, oldVal) {
          this.handleError()
        },
        immediate: true,
      },
    },
    created() {
      this.getPlantBasicList()
    },
    mounted() {
      this.$nextTick(() => {
        document.addEventListener('visibilitychange', this.handleError)
      })
      this.$baseEventBus.$on('handleLaunch', (value) => {
        this.handleClick(value)
      })
      this.$baseEventBus.$on('onRefresh', (value) => {
        value === 5 && this.onRefresh()
      })
    },
    beforeDestroy() {
      document.removeEventListener('visibilitychange', this.handleError)
      this.$baseEventBus.$off('handleLaunch')
    },
    methods: {
      ...mapActions({
        setPlantId: 'overview/setPlantId',
        setPlantInfo: 'overview/setPlantInfo',
        setPlantList: 'overview/setPlantList',
      }),
      // 获取电站列表
      async getPlantBasicList() {
        try {
          this.plantList = await this.$store.getters['common/getPlantList']

          if (this.plantList.length === 0) {
            const res = await getPlantBasicList()
            if (+res.code !== 200) return
            this.plantList = res.data || []
          }

          let id = await this.$store.getters['overview/getPlantId']
          this.plantId = id ? id : this.plantList[0].id
          // this.setPlantList(this.plantList)

          await this.selectChange()
        } catch (error) {
          console.warn(error)
        }
      },
      // 选择电站
      async selectChange() {
        this.setPlantId(this.plantId)
        this.getPlantById()
      },
      // 根据id获取电站详细信息
      async getPlantById() {
        try {
          const res = await getPlantById({
            plantId: this.plantId,
          })
          if (+res.code === 200) {
            this.plantInfo = res.data
            this.setPlantInfo(this.plantInfo)
          }
        } catch (error) {
          console.warn(error)
        }
      },
      // 点击卡片
      handleClick({ title, type }) {
        this.cardList.forEach((i) => {
          i.isFocus = i.type === type && i.title === title
        })
        this.cardTitle = title
        this.cardType = type
        this.isThree = false
      },
      // 关闭卡片
      async handleClose(value) {
        this.cardTitle = ''
        this.cardType = 0
        if (!value) {
          this.isThree = true
        }
        await this.getOverview()
        this.getWeatherData()
      },
      // 获取大屏宽度
      getScreenHeight({ width, height }) {
        this.isW450 = width < 1500
      },
      // 获取卡片展开高度
      getMaxHeight({ width, height }) {
        this.maxHeight = height - 40
      },
      // 切换3D/2D
      handleSwitch() {
        this.isThree = !this.isThree
        this.$baseEventBus.$emit('handleCardType', -1, this.isThree)
      },
      // 刷新
      async onRefresh() {
        await this.getOverview()
        this.getWeatherData()
      },
      // 获取卡片信息
      async getOverview() {
        try {
          const res = await getOverview({
            plantId: this.plantId,
          })
          if (res.code === 200 && res.data) {
            const { deviceList, plantCardVo, plantDeviceDataVo } = res.data

            /***** 卡片缩略图 start*****/
            this.cardList.forEach((item) => {
              // 电站中无电池时，不显示电池
              if (item.id === 'batteryCard') {
                item.isShow = deviceList.some((i) => i.deviceType === 'bdcbat' || i.deviceType === 'ark')
              }
              // 无电表时不显示电网与负载消耗
              if (['gridCard', 'payLoadCard'].includes(item.id)) {
                item.isShow = deviceList.some((i) => i.deviceType === 'ammeter')
              }
            })
            // 卡片缩略图数据
            Object.keys(plantCardVo).forEach((key) => {
              const card = this.cardList.find((it) => it.id === key)
              if (!card) return
              // 电池、电网、收益
              const isBatteryGridIncome = [2, 4, 7].includes(card.type)
              const { unit, hasStorageInCome } = plantCardVo[key]

              if (isBatteryGridIncome) {
                card.btnList.forEach((btn) => {
                  if (btn.id === 'hasStorageInCome') {
                    btn.isOpen = hasStorageInCome
                    this.hasStorageInCome = hasStorageInCome
                    this.incomeUnit = unit
                  }
                  this.updateCardData(btn.data, plantCardVo[key], unit)
                })
              } else {
                // 光伏、负载、参数对比
                this.updateCardData(card.data, plantCardVo[key], unit)
              }
            })

            /***** 卡片缩略图 end*****/

            // 采集器数量
            this.datalogCount = plantDeviceDataVo.datalogCount
            // 逆变器数量
            this.deviceCount = plantDeviceDataVo.deviceCount
            // 电表数量
            this.ammeterCount = plantDeviceDataVo.ammeterCount

            this.currentFlowData.isInvFault = plantDeviceDataVo.isInvFault
            this.currentFlowData.isBatFault = plantDeviceDataVo.isBatFault
            this.currentFlowData.plantStatus = plantDeviceDataVo.plantStatus

            /***** 3D拓扑图展开 start*****/
            //TODO: 是否存在充电桩、groboost、油机 (先不做)
            this.currentFlowData.chargePile = false
            this.currentFlowData.groboost = false
            this.currentFlowData.oilEngine = false

            // 电池是否存在
            this.currentFlowData.battery = plantDeviceDataVo.batteryData.length > 0 && deviceList.some((i) => i.deviceType === 'bdcbat')

            // 充电桩数据
            this.currentFlowData.chargePileData.value = Math.abs(plantDeviceDataVo.chargePower)

            // 负载消耗数据
            this.currentFlowData.buildingData.value = Math.abs(plantDeviceDataVo.otherPower)

            // 光伏组件数据
            this.currentFlowData.panelData.value = Math.abs(plantDeviceDataVo.power)
            this.currentFlowData.panelData.data = []
            this.currentFlowData.panelData.data.push(plantDeviceDataVo)

            // 逆变器数据
            this.currentFlowData.inverterData.data = plantDeviceDataVo.invertData?.reduce((pre, cur, index) => {
              cur.number = index + 1
              pre.push(cur)
              return pre
            }, [])

            // 电池数据
            this.currentFlowData.batteryData.value = Math.abs(plantDeviceDataVo.batteryPower)
            this.currentFlowData.batteryData.data = plantDeviceDataVo.batteryData?.reduce((pre, cur, index) => {
              cur.number = index + 1
              pre.push(cur)
              return pre
            }, [])
            // true：电池放电，false：电池充电
            this.currentFlowData.batteryData.batteryIn = plantDeviceDataVo.batteryIn
            this.currentFlowData.batteryData.label = this.currentFlowData.batteryData.batteryIn
              ? this.$t('battery_discharge_n_ser')
              : this.$t('wjd_Charged_n_ser')

            // 电网数据
            this.currentFlowData.powerGridData.value = Math.abs(plantDeviceDataVo.gridPower)
            // true：电网取电，false：电网馈电
            this.currentFlowData.powerGridData.gridIn = plantDeviceDataVo.gridIn
            this.currentFlowData.powerGridData.label = this.currentFlowData.powerGridData.gridIn
              ? this.$t('wjd_Imported_From_Grid_n_ser')
              : this.$t('pNeYnKSN_biHqajDt_BVZTf')

            // 电池、电网状态变化，功率变化处理
            const cardMap = {
              batteryCard: {
                btnNum: plantDeviceDataVo.batteryIn ? 0 : 1,
                idToReset: 'batteryPower',
              },
              gridCard: {
                btnNum: plantDeviceDataVo.gridIn ? 1 : 0,
                idToReset: 'power',
              },
            }

            this.cardList.forEach((item) => {
              const { id, btnList } = item
              const { btnNum, idToReset } = cardMap[id] || {}

              if (btnNum !== undefined) {
                btnList[btnNum].data.forEach((dataItem) => {
                  if (dataItem.id === idToReset) {
                    dataItem.value = 0
                  }
                })
              }
            })
            /***** 3D拓扑图展开 end*****/
          }
        } catch (error) {
          console.warn(error)
        }
      },
      // 获取天气信息
      async getWeatherData() {
        try {
          const { plantLat, plantLng } = this.plantInfo
          const res = await getWeatherData({
            lon: plantLng,
            lat: plantLat,
          })
          if (res.code === 200 && res.data) {
            const { basic, hour, sevenDay } = res.data
            // 最近3个小时数据
            const nowTime = this.$dayjs().format('HH:00')
            const wList = hour.map((i) => {
              return {
                address: basic.parent_city,
                icon: i.icon,
                value: i.temp,
                unit: '°C',
                time: this.$dayjs(i.fxTime).format('HH:mm'),
              }
            })
            wList.sort((a, b) => {
              if (a.time < b.time) {
                return -1
              }
              if (a.time > b.time) {
                return 1
              }
              return 0
            })
            const nowInd = wList.findIndex((i) => i.time === nowTime)
            this.cardList[4].data = [...wList].splice(nowInd, 3)

            // 最低温度、最高温度
            const tData = []
            hour.forEach((item) => tData.push(item.temp))
            this.weatherMinMax[0].value = sevenDay[0].tempMin
            this.weatherMinMax[1].value = sevenDay[0].tempMax
            this.cardList[4].list = this.weatherMinMax

            // 最近七天数据
            this.weatherData = res.data
          }
        } catch (error) {
          console.warn(error)
        }
      },
      // 点击显示电站详情
      handlePlant() {
        this.isPlant = !this.isPlant
        if (this.isPlant) {
          this.slideClass = 'slide-in-right'
        } else {
          this.slideClass = 'slide-out-right'
        }
      },
      // 判断异常情况
      handleError() {
        if (this.plantList.length === 0 || this.datalogCount === 0 || this.deviceCount === 0 || !this.isThree || this.cardType !== 0) {
          this.$baseEventBus.$emit('handleCardType', -1, false)
        } else {
          this.$baseEventBus.$emit('handleCardType', 0, true)
        }
      },
      /**
       * 处理卡片数据
       * @param dataList 本地需要修改的数据
       * @param cardData 传入的卡片数据
       * @param unit 单位
       */
      updateCardData(dataList, cardData, unit) {
        Object.keys(cardData).forEach((key) => {
          const item = dataList.find((item) => item.id === key)
          if (item) {
            item.value = cardData[key] ? Math.abs(cardData[key]) : 0
            unit && (item.unit = unit)
          }
        })
      },
    },
  }
</script>

<style lang="scss" scoped>
  ::v-deep .el-card {
    margin-bottom: 0;
    border-radius: 8px;
    .el-card__header {
      padding: 12px 24px;
      height: 48px;
      background-color: #ffffff;
      border-bottom: 1px solid rgba(0, 0, 0, 0.08);
      box-sizing: border-box;
      span {
        font-size: 16px;
        color: #777b75;
        line-height: 24px;
      }
    }
    .el-card__body {
      padding: 20px 24px 24px;
      height: calc(100% - 48px);
      background-color: #ffffff;
      box-sizing: border-box;
    }
  }
  // 总览布局
  .index {
    &-container {
      position: fixed;
      top: 0;
      left: 0;
      z-index: 900;
      padding: 0px !important;
      width: 100%;
      height: 100%;
      background-color: #e4e6ea !important;
      overflow: hidden;
    }
    &-container-bg {
      background: transparent url('~@/assets/overview/main-bg.png') no-repeat 0px 0px !important;
      background-size: 100% 100% !important;
    }
    &-select {
      align-items: flex-end;
      .select-box {
        height: 32px;
        width: 200px;
        margin-top: 8px;
        padding-right: 20px;
        background-color: transparent;
        ::v-deep .el-input {
          .el-input__inner {
            font-size: 14px;
            font-weight: 600;
            border-radius: 16px;
            color: rgba(0, 0, 0, 0.9);
            background: #e6e9ed;
            border: 1px solid #ffffff;
          }
        }
      }
    }
    &-main {
      margin-top: 57px;
      padding: 24px 32px;
      width: 100%;
      height: calc(100% - 57px) !important;
      box-sizing: border-box;
    }
    &-list {
      position: relative;
      z-index: 1000;
      // width: 380px;
      width: 20.4741%;
      height: 100%;
      gap: 20px 0;
      box-sizing: border-box;
      overflow-x: hidden;
      overflow-y: auto;
      // 兼容火狐
      @-moz-document url-prefix() {
        & {
          scrollbar-width: thin;
          scrollbar-color: transparent transparent;
        }
        &:hover {
          scrollbar-width: thin;
          scrollbar-color: #c1c9d3 transparent;
        }
      }
      &::-webkit-scrollbar-thumb {
        background-color: transparent;
      }
      &:hover::-webkit-scrollbar-thumb {
        background-color: #c1c9d3;
      }
      &::-webkit-scrollbar-track:hover {
        background-color: transparent;
      }
      &::-webkit-scrollbar-thumb:hover {
        background-color: #adb5bd;
        cursor: pointer;
      }
      &-item {
        flex-shrink: 0;
        width: 98%;
        border-radius: 12px;
        background: #ffffff;
      }
      &-none {
        display: none !important;
      }
    }
    &-content {
      position: relative;
      margin-left: 8px;
      width: calc(100% - 20.4741%);
      height: 100%;
      &-main {
        height: 100%;
        width: 100%;
      }
    }
  }
  // nav栏
  .nav {
    display: flex;
    justify-content: space-between;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 100%;
    height: 48px;
    &-tip {
      padding: 12px 25px 12px 12px;
      width: 680px;
      // height: 47px;
      border-radius: 12px;
      .icon {
        color: red;
        width: 16px !important;
        height: 16px !important;
      }
      ::v-deep .el-alert__title {
        font-size: 16px;
      }
      ::v-deep .el-alert__closebtn {
        top: 50%;
        transform: translateY(-50%);
        font-size: 14px;
      }
    }
    &-w450 {
      width: 450px;
    }
    &-right {
      align-items: center;
      gap: 0 20px;
      padding-right: 20px;
    }
    &-select {
      width: 200px;
      background-color: transparent;
      ::v-deep .el-input {
        .el-input__inner {
          font-size: 14px;
          font-weight: 600;
          border-radius: 16px;
          color: rgba(0, 0, 0, 0.9);
          background: #e6e9ed;
          border: 1px solid #ffffff;
        }
      }
    }
    &-btn {
      align-items: center;
      width: 118px;
      height: 32px;
      border-radius: 16px;
      box-sizing: border-box;
      background: #e6e9ed;
      border: 1px solid #ffffff;
      > span {
        width: 56px;
        height: 26px;
        line-height: 26px;
        text-align: center;
        font-size: 16px;
        font-weight: bold;
        border-radius: 13px;
        cursor: pointer;
        color: rgba(0, 0, 0, 0.4);
        background-color: transparent;
        transition: background-color 0.5s;
      }
      .is-active {
        color: rgba(0, 0, 0, 0.9);
        background-color: #ffffff;
      }
    }
  }
  // 电站详情
  .plant {
    &-show {
      position: fixed;
      right: 0px;
      top: 50%;
      width: 40px;
      height: 180px;
      transform: translateY(-50%);
      cursor: pointer;
      background-image: url('~@/assets/overview/plant-show.png');
      &:hover .icon {
        color: #b4b4b4 !important;
      }
      .icon {
        width: 24px;
        height: 24px;
      }
    }
    &-detail {
      position: fixed;
      right: 0px;
      top: 54%;
      z-index: 1000;
      padding: 16px 16px 30px;
      width: 290px;
      transform: translateX(100%) translateY(-22%);
      font-size: 16px;
      font-weight: bold;
      color: rgba(0, 0, 0, 0.7);
      background: #ffffff;
      border-radius: 0 0 0 8px;
      box-sizing: border-box;
      border: 1px solid rgba(0, 0, 0, 0.2);
    }
    &-box {
      position: relative;
    }
    &-close {
      position: absolute;
      top: -17px;
      left: -56px;
      width: 40px;
      height: 94px;
      background-image: url('~@/assets/overview/plant-close.png');
      .icon {
        width: 24px;
        height: 24px;
      }
    }
    &-top {
      flex-direction: column;
      margin-bottom: 30px;
      width: 100%;
    }
    &-house {
      margin-bottom: 16px;
      width: 100%;
      height: 120px;
      border-radius: 4px;
    }
    &-list {
      &:last-child {
        margin-bottom: 0;
      }
      .label {
        color: #333333;
        font-weight: normal;
      }
    }
  }
  @keyframes slideInRight {
    from {
      transform: translateX(100%) translateY(-22%);
    }
    to {
      transform: translateX(0) translateY(-22%);
    }
  }
  @keyframes slideOutRight {
    from {
      transform: translateX(0) translateY(-22%);
    }
    to {
      transform: translateX(100%) translateY(-22%);
    }
  }
  .slide-in-right {
    animation: slideInRight 0.5s forwards;
  }
  .slide-out-right {
    animation: slideOutRight 0.5s forwards;
  }
</style>
