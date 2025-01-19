<!-- 2D能量拓扑 -->
<template>
  <div class="box-container">
    <div class="box-center" :style="{ transform: `translateX(-50%) translateY(-50%) scale(${scaleNum})` }">
      <!-- 设备背景图片 -->
      <div class="box-img">
        <!-- 电网：默认展示 -->
        <div class="grid">
          <div class="grid-device bg-img-full"></div>
          <div class="grid-line">
            <div
              :class="`${
                flowData.powerGridData.value === 0
                  ? ''
                  : flowData.powerGridData.gridIn
                  ? 'grid-bottom top-to-bottom'
                  : 'inverter-top bottom-to-top'
              }`"
            ></div>
          </div>
          <div class="grid-box box">
            <div class="box-title">{{ flowData.powerGridData.title }}</div>
            <div class="box-data">
              <span class="box-value">
                {{ flowData.powerGridData.value != '--' ? $utils.formatPowerNumber(flowData.powerGridData.value, 'W') : '--' }}
              </span>
              <span class="box-unit">{{ $utils.getUnitByNumber(flowData.powerGridData.value, 'W') }}</span>
            </div>
            <div class="box-label">{{ flowData.powerGridData.label }}</div>
          </div>
        </div>
        <!-- 光伏组件：默认展示 -->
        <div class="panel">
          <div class="panel-device bg-img-full"></div>
          <div class="panel-line">
            <div :class="`${flowData.panelData.value === 0 ? '' : 'panel-right left-to-right'}`"></div>
          </div>
          <div class="panel-box box flex-flex-column">
            <el-popover placement="top" :visible-arrow="false" trigger="click">
              <el-table
                class="popover-table"
                :header-cell-style="headerCellStyle"
                :cell-style="cellStyle"
                :data="flowData.panelData.data"
                :max-height="300"
              >
                <el-table-column
                  v-for="item in flowData.panelData.list"
                  :min-width="$utils.flexWidth(item.id, flowData.panelData.data, item.label, [], ['totalEnergy'])"
                  :prop="item.id"
                  :label="item.label"
                  :key="item.id"
                >
                  <template slot-scope="scope">
                    <div v-if="item.id === 'deviceCount'">
                      <span class="mr-5">{{ scope.row.deviceCount }}</span>
                      <span>{{ $t('new_station_n_ser') }}</span>
                    </div>
                    <div v-if="item.id === 'power'">
                      <span class="mr-5">
                        {{ $utils.formatPowerNumber(scope.row.power) }}
                      </span>
                      <span>
                        {{ $utils.getUnitByNumber(scope.row.power) }}
                      </span>
                    </div>
                    <div v-if="item.id === 'totalEnergy'">
                      <span class="mr-5">
                        {{ $utils.formatPowerNumber(scope.row.totalEnergy, 'kWh') }}
                      </span>
                      <span>
                        {{ $utils.getUnitByNumber(scope.row.totalEnergy, 'kWh') }}
                      </span>
                    </div>
                  </template>
                </el-table-column>
              </el-table>
              <div class="box-title-shadow box-btn flex-space-between" slot="reference">
                <!-- {{ flowData.panelData.title }} -->
                {{ $t('jXpWRPuG_hRTpoMpa_ycLuA') }}
                <svg class="iconpark-icon icon ml-5"><use href="#xiangyoujiantou"></use></svg>
              </div>
            </el-popover>
            <div class="box-data">
              <span class="box-value">
                {{ flowData.panelData.value != '--' ? $utils.formatPowerNumber(flowData.panelData.value, 'W') : '--' }}
              </span>
              <span class="box-unit">{{ $utils.getUnitByNumber(flowData.panelData.value, 'W') }}</span>
            </div>
            <div class="box-label">{{ flowData.panelData.label }}</div>
          </div>
        </div>
        <!-- 逆变器：默认展示 -->
        <div class="inverter">
          <div class="inverter-device bg-img-full"></div>
          <div class="inverter-box box flex-flex-column text-nowrap">
            <el-popover placement="top" :visible-arrow="false" trigger="click">
              <el-table
                class="popover-table"
                :header-cell-style="headerCellStyle"
                :cell-style="cellStyle"
                :data="flowData.inverterData.data"
                :max-height="250"
              >
                <el-table-column
                  v-for="item in flowData.inverterData.list"
                  :min-width="$utils.flexWidth(item.id, flowData.inverterData.data, item.label, ['lost'], [])"
                  :prop="item.id"
                  :label="item.label"
                  :key="item.id"
                >
                  <template slot-scope="scope">
                    <div class="box-lost" v-if="item.id === 'lost'">
                      <span :class="`${scope.row.lost ? 'rect-offline' : 'rect-online'}`">
                        {{ scope.row.lost ? $t('offline') : $t('online_n_ser') }}
                      </span>
                    </div>
                    <div v-else-if="item.id === 'workModeDesc'">
                      <span>{{ setWorkModeDesc(scope.row) }}</span>
                    </div>
                    <div v-else>{{ scope.row[item.id] }}</div>
                  </template>
                </el-table-column>
              </el-table>
              <!-- 逆变器 -->
              <div class="box-title-shadow box-btn flex-space-between" slot="reference">
                {{ $t('inverter') }}
                <svg class="iconpark-icon icon ml-5"><use href="#xiangyoujiantou"></use></svg>
              </div>
            </el-popover>
          </div>
          <div class="inverter-line">
            <div :class="`${isPayLoad ? 'inverter-bottom top-to-bottom' : ''} delay-1`"></div>
          </div>
          <div class="inverter-gao bg-img-full" v-if="flowData.isInvFault === 1"></div>
        </div>
        <!-- 电池 -->
        <div class="battery" v-if="flowData.battery">
          <div class="battery-device bg-img-full"></div>
          <div class="battery-line">
            <div
              :class="`${
                flowData.batteryData.value === 0
                  ? ''
                  : flowData.batteryData.batteryIn
                  ? 'battery-left right-to-left'
                  : 'inverter-right left-to-right'
              } delay-1`"
            ></div>
          </div>
          <div class="battery-box box flex-flex-column text-nowrap">
            <el-popover placement="top" :visible-arrow="false" trigger="click">
              <el-table
                class="popover-table"
                :header-cell-style="headerCellStyle"
                :cell-style="cellStyle"
                :data="flowData.batteryData.data"
                :max-height="250"
              >
                <el-table-column
                  v-for="item in batteryDataList"
                  :min-width="$utils.flexWidth(item.id, flowData.batteryData.data, item.label, [], ['soc'])"
                  :prop="item.id"
                  :label="item.label"
                  :key="item.id"
                >
                  <template slot-scope="scope">
                    <div v-if="['chargePower', 'dischargePower'].includes(item.id)">
                      <span class="mr-5">
                        {{ $utils.formatPowerNumber(scope.row[item.id]) }}
                      </span>
                      <span>
                        {{ $utils.getUnitByNumber(scope.row[item.id]) }}
                      </span>
                    </div>
                    <div v-else-if="item.id === 'soc'">
                      <span :class="handleSOC(scope.row)">{{ scope.row.soc + ' %' }}</span>
                    </div>
                    <div v-else>{{ scope.row[item.id] }}</div>
                  </template>
                </el-table-column>
              </el-table>
              <div class="box-title-shadow box-btn flex-space-between" slot="reference">
                {{ flowData.batteryData.title }}
                <svg class="iconpark-icon icon ml-5"><use href="#xiangyoujiantou"></use></svg>
              </div>
            </el-popover>
            <div class="box-data">
              <span class="box-value">
                {{ flowData.batteryData.value != '--' ? $utils.formatPowerNumber(flowData.batteryData.value, 'W') : '--' }}
              </span>
              <span class="box-unit">{{ $utils.getUnitByNumber(flowData.batteryData.value, 'W') }}</span>
            </div>
            <div class="box-label">{{ flowData.batteryData.label }}</div>
          </div>
        </div>
        <!-- line -->
        <div class="line" v-if="flowData.chargePile || flowData.groboost"></div>
        <!-- 充电桩 -->
        <div class="charge-pile" v-if="flowData.chargePile">
          <div class="charge-pile-device bg-img-full"></div>
          <div class="charge-pile-box box">
            <div class="box-title">{{ flowData.chargePileData.title }}</div>
            <div class="box-data">
              <span class="box-value">
                {{ flowData.chargePileData.value != '--' ? $utils.formatPowerNumber(flowData.chargePileData.value, 'W') : '--' }}
              </span>
              <span class="box-unit">{{ $utils.getUnitByNumber(flowData.chargePileData.value, 'W') }}</span>
            </div>
            <div class="box-label">{{ flowData.chargePileData.label }}</div>
          </div>
        </div>
        <!-- groboost -->
        <div class="groboost" v-if="flowData.groboost">
          <div class="groboost-device bg-img-full"></div>
          <div class="groboost-box box">
            <div class="box-title">{{ flowData.groboostData.title }}</div>
            <div class="box-data">
              <span class="box-value">
                {{ flowData.groboostData.value != '--' ? $utils.formatPowerNumber(flowData.groboostData.value, 'W') : '--' }}
              </span>
              <span class="box-unit">{{ $utils.getUnitByNumber(flowData.groboostData.value, 'W') }}</span>
            </div>
            <div class="box-label">{{ flowData.groboostData.label }}</div>
          </div>
        </div>
        <!-- building -->
        <div class="building" :class="{ 'building-only': !flowData.chargePile && !flowData.groboost }">
          <div class="building-device bg-img-full"></div>
          <div class="building-box box">
            <div class="box-title">{{ flowData.buildingData.title }}</div>
            <div class="box-data">
              <span class="box-value">
                {{ flowData.buildingData.value != '--' ? $utils.formatPowerNumber(flowData.buildingData.value, 'W') : '--' }}
              </span>
              <span class="box-unit">{{ $utils.getUnitByNumber(flowData.buildingData.value, 'W') }}</span>
            </div>
            <div class="box-label">{{ flowData.buildingData.label }}</div>
          </div>
          <div class="building-line" v-if="!flowData.chargePile && !flowData.groboost"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'energyTopology',
    props: {
      currentFlowData: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        //表格配置
        tableStyleConfig: this.$store.getters['table/getTableStyleConfig'],
        // 能流数据
        flowData: {},
        // 缩放比
        scaleNum: 1,
      }
    },
    computed: {
      isInverterError() {
        const { data } = this.flowData.inverterData
        if (data.some((i) => i.lost)) {
          return true
        } else {
          return false
        }
      },
      isPayLoad() {
        if (!this.flowData.chargePile && !this.flowData.groboost && this.flowData.buildingData.value === 0) {
          return false
        }
        if (this.flowData.chargePileData.value === 0 && this.flowData.groboostData.value === 0 && this.flowData.buildingData.value === 0) {
          return false
        }
        return true
      },
      batteryDataList() {
        let arr = []
        this.flowData.batteryData.list.forEach((item) => {
          if (!this.flowData.batteryData.batteryIn) {
            item.id !== 'dischargePower' && arr.push(item)
          } else {
            item.id !== 'chargePower' && arr.push(item)
          }
        })
        return arr
      },
      headerCellStyle() {
        return {
          ...this.tableStyleConfig['header-cell-style'],
          'text-align': 'center',
        }
      },
      cellStyle() {
        return {
          ...this.tableStyleConfig['cell-style'],
          height: '40px',
          padding: '6px',
          'text-align': 'center',
          'white-space': 'nowrap',
          overflow: 'visible',
        }
      },
    },
    watch: {
      currentFlowData: {
        handler(newVal, oldVal) {
          this.flowData = newVal;
          console.log(this.flowData,"this.flowData数据变化")
        },
        immediate: true,
      },
    },
    mounted() {
      window.addEventListener('resize', this.getScreenWidth)
      this.getScreenWidth()
    },
    beforeDestroy() {
      window.removeEventListener('resize', this.getScreenWidth)
    },
    methods: {
      // 鼠标移入/移出事件
      handlerMouse(value) {
        const arr = ['inverterData', 'panelData', 'batteryData']
        if (arr.includes(value)) {
          this.flowData[value].isFocus = true
        } else if (value === '') {
          arr.forEach((i) => {
            this.flowData[i].isFocus = false
          })
        }
      },
      // 处理SOC字体颜色
      handleSOC({ soc }) {
        const value = Number(soc)
        if (value <= 25) {
          return 'status-error'
        } else if (value >= 80) {
          return 'status-normal'
        } else {
          return 'status-wait'
        }
      },
      // 获取浏览器尺寸
      getScreenWidth() {
        let innerWidth = window.innerWidth
        this.scaleNum = innerWidth / 1920
      },
      // 设置运行模式文案
      setWorkModeDesc({ workModeDesc, workMode }) {
        let text = ''
        if (workModeDesc) {
          text = workModeDesc
        } else {
          let TEXTMAP = {
            0: this.$t('load_first_n_ser'), //负载优先
            1: this.$t('bat_first_n_ser'), //电池优先
            2: this.$t('grid_first_n_ser'), //电网优先
            6: this.$t('load_first_n_ser'), //并网运行
          }
          text = TEXTMAP[workMode] ? TEXTMAP[workMode] : '--'
        }
        return text
      },
    },
  }
</script>

<style lang="scss" scoped>
  .box {
    &-container {
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      border-radius: 12px;
      background: #ffffff;
      overflow: hidden;
    }
    &-center {
      position: relative;
      left: 50%;
      top: 50%;
      transform: translateX(-50%) translateY(-50%);
      width: 1020px;
      height: 720px;
    }
    &-img {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 0;
      width: 100%;
      height: 100%;
      // 电网
      .grid {
        position: absolute;
        left: 50%;
        top: 0%;
        z-index: 1;
        width: 116px;
        height: 116px;
        transform: translateX(-50%) translateY(0%);
        background-color: #fff;
        &-device {
          width: 100%;
          height: 100%;
          background-image: url('~@/assets/overview/grid-2D.png');
        }
        &-line {
          position: absolute;
          left: 50%;
          top: 96%;
          width: 2px;
          height: 170px;
          transform: translateX(-50%) translateY(0%);
          background: #d5d5d6;
        }
      }
      // 光伏组件
      .panel {
        position: absolute;
        left: 5%;
        top: 47%;
        z-index: 1;
        width: 116px;
        height: 116px;
        transform: translateX(0%) translateY(-50%);
        background-color: #fff;
        &-device {
          width: 100%;
          height: 100%;
          background-image: url('~@/assets/overview/panel-2D.png');
        }
        &-line {
          position: absolute;
          left: 100%;
          top: 50%;
          width: 285px;
          height: 2px;
          transform: translateX(0%) translateY(-50%);
          background: #d5d5d6;
        }
        &-box {
          align-items: center;
          left: 5% !important;
          top: 90% !important;
          .box-btn {
            &:hover {
              background: linear-gradient(0deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), rgba(52, 55, 61, 0.9);
            }
          }
        }
      }
      // 逆变器
      .inverter {
        position: absolute;
        left: 50%;
        top: 47%;
        z-index: 0;
        width: 116px;
        height: 116px;
        transform: translateX(-50%) translateY(-50%);
        background-color: #fff;
        &-device {
          width: 100%;
          height: 100%;
          background-image: url('~@/assets/overview/inverter-2D.png');
        }
        &-box {
          align-items: center;
          left: 5% !important;
          top: 90% !important;
          .box-btn {
            &:hover {
              background: linear-gradient(0deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), rgba(52, 55, 61, 0.9);
            }
          }
        }
        &-line {
          position: absolute;
          left: 50%;
          bottom: -230%;
          width: 2px;
          height: 180px;
          transform: translateX(0%) translateY(-50%);
          background: #d5d5d6;
        }
        &-gao {
          position: absolute;
          right: -16px;
          bottom: -13px;
          width: 52px;
          height: 52px;
          background-image: url('~@/assets/overview/inverter-gao.png');
        }
      }
      // 电池
      .battery {
        position: absolute;
        right: 5%;
        top: 47%;
        z-index: 1;
        width: 116px;
        height: 116px;
        transform: translateX(0%) translateY(-50%);
        background-color: #fff;
        &-device {
          width: 100%;
          height: 100%;
          background-image: url('~@/assets/overview/battery-2D.png');
        }
        &-line {
          position: absolute;
          right: 99%;
          top: 49%;
          width: 287px;
          height: 2px;
          transform: translateX(0%) translateY(-50%);
          background: #d5d5d6;
        }
        &-box {
          align-items: center;
          left: 5% !important;
          top: 90% !important;
          .box-btn {
            &:hover {
              background: linear-gradient(0deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), rgba(52, 55, 61, 0.9);
            }
          }
        }
      }
      // 负载横线
      .line {
        position: absolute;
        left: 50%;
        bottom: 14.4%;
        width: 802px;
        height: 30px;
        transform: translateX(-50%) translateY(-50%);
        box-sizing: border-box;
        border: 2px solid #d5d5d6;
        border-radius: 6px 6px 0 0;
        border-bottom: none;
      }
      // 充电桩
      .charge-pile {
        position: absolute;
        left: 5%;
        bottom: 1%;
        z-index: 1;
        width: 116px;
        height: 116px;
        transform: translateX(0%) translateY(0%);
        background-color: #fff;
        &-device {
          width: 100%;
          height: 100%;
          background-image: url('~@/assets/overview/charge-pile-2D.png');
        }
      }
      // groboost
      .groboost {
        position: absolute;
        left: 50%;
        bottom: 1%;
        z-index: 1;
        width: 116px;
        height: 116px;
        transform: translateX(-50%) translateY(0%);
        background-color: #fff;
        &-device {
          width: 100%;
          height: 100%;
          background-image: url('~@/assets/overview/groboost-2D.png');
        }
      }
      // building
      .building {
        position: absolute;
        right: 5%;
        bottom: 1%;
        z-index: 1;
        width: 116px;
        height: 116px;
        transform: translateX(0%) translateY(0%);
        background-color: #fff;
        &-device {
          width: 100%;
          height: 100%;
          background-image: url('~@/assets/overview/building-2D.png');
        }
      }
      .building-only {
        right: 44.2% !important;
        bottom: 4.3% !important;
      }
      // box
      .box {
        position: absolute;
        left: 110%;
        top: 0%;
        z-index: 10;
        padding-top: 15px;
        height: 114px;
        width: 114px;
        box-sizing: border-box;
        &-title {
          margin-bottom: 15px;
          font-size: 16px;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.9);
        }
        &-title-shadow {
          align-items: center;
          margin-bottom: 15px;
          padding: 0 10px;
          // width: 90px;
          height: 34px;
          font-size: 14px;
          color: rgba(255, 255, 255, 0.9);
          border-radius: 8px;
          background: rgba(52, 55, 61, 0.9);
          border: 1px solid rgba(0, 0, 0, 0.5);
          box-sizing: border-box;
          cursor: pointer;
          .icon {
            color: rgba(255, 255, 255, 0.9);
          }
        }
        &-data {
          margin-bottom: 10px;
          font-size: 24px;
          font-weight: 600;
          color: #000000;
        }
        &-value {
          margin-right: 5px;
        }
        &-unit {
          font-size: 14px;
          font-weight: 500;
          color: rgba(0, 0, 0, 0.8);
        }
        &-label {
          font-size: 14px;
          font-weight: 600;
          color: rgba(0, 0, 0, 0.8);
        }
      }
      // 电网-->逆变器
      .grid-bottom {
        position: absolute;
        left: 50%;
        top: 0%;
        transform: translateX(-50%) translateY(0%);
        width: 4px;
        height: 60px;
        border-radius: 0 0 4px 4px;
        background: linear-gradient(180deg, rgba(114, 46, 209, 0) 17%, #722ed1 134%);
      }
      // 逆变器-->电网
      .inverter-top {
        position: absolute;
        left: 50%;
        bottom: 0%;
        transform: translateX(-50%) translateY(0%);
        width: 4px;
        height: 60px;
        border-radius: 4px 4px 0 0;
        background: linear-gradient(0deg, rgba(24, 144, 255, 0) 17%, #1890ff 78%);
      }
      // 光伏组件-->逆变器
      .panel-right {
        position: absolute;
        left: 5%;
        top: 47%;
        transform: translateX(0%) translateY(-50%);
        width: 60px;
        height: 4px;
        border-radius: 0 4px 4px 0;
        background: linear-gradient(90deg, rgba(246, 234, 177, 0) 1%, #ffd200 78%);
      }
      // 逆变器-->电池
      .inverter-right {
        position: absolute;
        left: 5%;
        top: 47%;
        transform: translateX(0%) translateY(-50%);
        width: 60px;
        height: 4px;
        border-radius: 0 4px 4px 0;
        background: linear-gradient(90deg, rgba(246, 234, 177, 0) 1%, #1890ff 78%);
      }
      // 电池-->逆变器
      .battery-left {
        position: absolute;
        right: 5%;
        top: 47%;
        transform: translateX(0%) translateY(-50%);
        width: 100px;
        height: 4px;
        border-radius: 4px 0 0 4px;
        background: linear-gradient(to left, rgba(111, 186, 44, 0) 53%, #6fba2c 106%);
      }
      // 逆变器-->负载
      .inverter-bottom {
        position: absolute;
        left: 50%;
        top: 0%;
        transform: translateX(-50%) translateY(0%);
        width: 4px;
        height: 60px;
        border-radius: 0 0 4px 4px;
        background: linear-gradient(180deg, rgba(114, 46, 209, 0) 17%, #1890ff 134%);
      }
      /** 箭头从上往下流动 **/
      .top-to-bottom {
        -webkit-animation: top-to-bottom 2s cubic-bezier(0, 0, 0.74, 0.74) infinite;
        animation: top-to-bottom 2s cubic-bezier(0, 0, 0.74, 0.74) infinite;
      }
      /** 箭头从下往上流动 **/
      .bottom-to-top {
        -webkit-animation: bottom-to-top 2s cubic-bezier(0, 0, 0.74, 0.74) infinite;
        animation: bottom-to-top 2s cubic-bezier(0, 0, 0.74, 0.74) infinite;
      }
      /** 箭头从左往右流动 **/
      .left-to-right {
        -webkit-animation: left-to-right 2s cubic-bezier(0, 0, 0.74, 0.74) infinite;
        animation: left-to-right 2s cubic-bezier(0, 0, 0.74, 0.74) infinite;
      }
      /** 箭头从右往左流动 **/
      .right-to-left {
        -webkit-animation: right-to-left 2s cubic-bezier(0, 0, 0.74, 0.74) infinite;
        animation: right-to-left 2s cubic-bezier(0, 0, 0.74, 0.74) infinite;
      }
      .delay-1 {
        animation-delay: -1s;
      }
      @keyframes top-to-bottom {
        0% {
          opacity: 0;
          top: -10%;
        }
        10% {
          opacity: 0.8;
          top: 0%;
        }
        100% {
          opacity: 0.6;
          top: 65%;
        }
      }
      @keyframes bottom-to-top {
        0% {
          opacity: 0;
          bottom: -10%;
        }
        10% {
          opacity: 0.8;
          bottom: 0%;
        }
        100% {
          opacity: 0.6;
          bottom: 65%;
        }
      }
      @keyframes left-to-right {
        0% {
          opacity: 0;
          left: -5%;
        }
        10% {
          opacity: 0.8;
          left: 0%;
        }
        100% {
          opacity: 0.5;
          left: 80%;
        }
      }
      @keyframes right-to-left {
        0% {
          opacity: 0;
          right: -5%;
        }
        10% {
          opacity: 0.8;
          right: 0%;
        }
        100% {
          opacity: 0.6;
          right: 60%;
        }
      }
    }
    &-lost {
      padding-left: 5px;
      height: 25px;
    }
  }
</style>
