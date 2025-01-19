<!-- 3D能量场景 -->
<template>
  <div class="box-container">
    <div class="box-center bg-img-full" :style="{ transform: `translateX(-50%) translateY(-50%) scale(${scaleNum})` }">
      <!-- 设备背景图片 -->
      <div class="box-img">
        <!-- 充电桩 -->
        <div class="charge-pile" v-if="flowData.chargePile">
          <div class="charge-pile-img bg-img-full"></div>
          <div class="charge-pile-box box">
            <div class="box-label">{{ $t('cdp_Charging_pile_n_ser') }}</div>
            <div class="box-data">
              <span class="value">
                {{ flowData.chargePileData.value != '--' ? $utils.formatPowerNumber(flowData.chargePileData.value) : '--' }}
              </span>
              <span class="unit">{{ $utils.getUnitByNumber(flowData.chargePileData.value) }}</span>
            </div>
          </div>
        </div>
        <!-- Groboost -->
        <div class="groboost" v-if="flowData.groboost">
          <div class="groboost-img bg-img-full"></div>
          <div class="groboost-box box">
            <div class="box-label">{{ 'Groboost' }}</div>
            <div class="box-data">
              <span class="value">
                {{ flowData.groboostData.value != '--' ? $utils.formatPowerNumber(flowData.groboostData.value) : '--' }}
              </span>
              <span class="unit">{{ $utils.getUnitByNumber(flowData.groboostData.value) }}</span>
            </div>
          </div>
        </div>
        <!-- 负载 -->
        <div class="building">
          <div class="building-img bg-img-full"></div>
          <div class="building-box box">
            <div class="box-label">{{ $t('lyl_load_n_ser') }}</div>
            <div class="box-data">
              <span class="value">
                {{ flowData.buildingData.value != '--' ? $utils.formatPowerNumber(flowData.buildingData.value) : '--' }}
              </span>
              <span class="unit">{{ $utils.getUnitByNumber(flowData.buildingData.value) }}</span>
            </div>
          </div>
        </div>
        <!-- 光伏 -->
        <div class="panel">
          <div class="panel-img bg-img-full"></div>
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
            <div class="panel-box box" slot="reference">
              <div class="box-label flex-space-between">
                {{ $t('jXpWRPuG_hRTpoMpa_ycLuA') }}
                <svg class="iconpark-icon icon ml-5"><use href="#xiangyoujiantou"></use></svg>
              </div>
              <div class="box-data">
                <span class="value">
                  {{ flowData.panelData.value != '--' ? $utils.formatPowerNumber(flowData.panelData.value) : '--' }}
                </span>
                <span class="unit">{{ $utils.getUnitByNumber(flowData.panelData.value) }}</span>
              </div>
            </div>
          </el-popover>
        </div>
        <!-- 逆变器 -->
        <div class="inverter">
          <div class="inverter-img bg-img-full"></div>
          <div class="inverter-box box text-nowrap">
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
              <div class="box-label flex-space-between" slot="reference">
                {{ $t('inverter') }}
                <svg class="iconpark-icon icon ml-5"><use href="#xiangyoujiantou"></use></svg>
              </div>
            </el-popover>
          </div>
          <div class="inverter-gao bg-img-full" v-if="flowData.isInvFault === 1"></div>
          <!-- <div class="inverter-point"></div> -->
        </div>
        <!-- 电池 -->
        <div class="battery" v-if="flowData.battery">
          <div class="battery-img bg-img-full"></div>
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
            <div class="battery-box box text-nowrap" slot="reference">
              <div class="box-label flex-space-between">
                {{ flowData.batteryData.label }}
                <svg class="iconpark-icon icon ml-5"><use href="#xiangyoujiantou"></use></svg>
              </div>
              <div class="box-data">
                <span class="value">
                  {{ flowData.batteryData.value != '--' ? $utils.formatPowerNumber(flowData.batteryData.value) : '--' }}
                </span>
                <span class="unit">{{ $utils.getUnitByNumber(flowData.batteryData.value) }}</span>
              </div>
            </div>
          </el-popover>
        </div>
        <!-- 电网 -->
        <div class="grid">
          <div class="grid-img bg-img-full"></div>
          <div class="grid-box box">
            <div class="box-label">{{ flowData.powerGridData.label }}</div>
            <div class="box-data">
              <span class="value">
                {{ flowData.powerGridData.value != '--' ? $utils.formatPowerNumber(flowData.powerGridData.value) : '--' }}
              </span>
              <span class="unit">{{ $utils.getUnitByNumber(flowData.powerGridData.value) }}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 固定模型svg路径 -->
      <div class="box-svg">
        <svg
          class="circle-load-rect-svg"
          version="1.1"
          viewbox="0 0 1526 553"
          xml:space="preserve"
          xmlns="http://www.w3.org/2000/svg"
          xmlns:xlink="http://www.w3.org/1999/xlink"
        >
          <!-- 逆变器==>充电桩 -->
          <!-- 路径 -->
          <polyline v-if="flowData.chargePile" class="g-rect-path" fill="none" :points="svgData[0]" stroke="#000014" />
          <!-- 单向流动 -->
          <polyline
            v-if="flowData.chargePile"
            :class="`g-rect-fill ${flowData.chargePileData.value === 0 ? '' : 'lineBack'}`"
            fill="none"
            :points="svgData[0]"
            :stroke="flowData.chargePileData.value === 0 ? '#000014' : '#00ff32'"
          />
          <!-- 逆变器==>groboost -->
          <!-- 路径 -->
          <polyline v-if="flowData.groboost" class="g-rect-path" fill="none" :points="svgData[1]" stroke="#000014" />
          <!-- 单向流动 -->
          <polyline
            v-if="flowData.groboost"
            :class="`g-rect-fill ${flowData.groboostData.value === 0 ? '' : 'lineBack'}`"
            fill="none"
            :points="svgData[1]"
            :stroke="flowData.groboostData.value === 0 ? '#000014' : '#00ff32'"
          />
          <!-- 逆变器==>负载消耗 -->
          <!-- 路径 -->
          <polyline class="g-rect-path" fill="none" :points="svgData[2]" stroke="#000014" />
          <!-- 单向流动 -->
          <polyline
            :class="`g-rect-fill ${flowData.buildingData.value === 0 ? '' : 'lineBack'}`"
            fill="none"
            :points="svgData[2]"
            :stroke="flowData.buildingData.value === 0 ? '#000014' : '#00ff32'"
          />
          <!-- PV==>逆变器 -->
          <!-- 路径 -->
          <polyline class="g-rect-path" fill="none" :points="svgData[3]" stroke="#000014" />
          <!-- 单向流动 -->
          <polyline
            :class="`g-rect-fill ${flowData.panelData.value === 0 ? '' : 'lineMove'}`"
            fill="none"
            :points="svgData[3]"
            :stroke="flowData.panelData.value === 0 ? '#000014' : '#ffd200'"
          />
          <!-- 充电：逆变器==>电池 放电：电池==>逆变器 -->
          <!-- 路径 -->
          <polyline v-if="flowData.battery" class="g-rect-path" fill="none" :points="svgData[4]" stroke="#000014" />
          <!-- 双向流动 -->
          <polyline
            v-if="flowData.battery"
            :class="`g-rect-fill ${flowData.batteryData.value === 0 ? '' : flowData.batteryData.batteryIn ? 'lineBack' : 'lineMove'}`"
            fill="none"
            :points="svgData[4]"
            :stroke="flowData.batteryData.value === 0 ? '#000014' : '#00ff32'"
          />
          <!-- 取电：电网==>逆变器 馈电：逆变器==>电网 -->
          <!-- 路径 -->
          <polyline class="g-rect-path" fill="none" :points="flowData.battery ? svgData[5] : svgData[7]" stroke="#000014" />
          <!-- 双向流动 -->         
          <polyline
            :class="`g-rect-fill ${flowData.powerGridData.value === 0 ? '' : flowData.powerGridData.gridIn ? 'lineBack' : 'lineMove'}`"
            fill="none"
            :points="flowData.powerGridData.value === 0 ? undefined : flowData.powerGridData.gridIn ? svgData[7] : svgData[6]"
            :stroke="flowData.powerGridData.value === 0 ? '' : '#00ff32'"
          />
        </svg>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'energyMap',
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
        // svg路径数据
        svgData: [
          '336,452 336,494 271,509 270,510 495,628 496,628 629,595 630,594 630,478 631,476 904,418',
          '264,280 265,307 345,344 410,330 428,320 428,391 479,413 480,474 481,475 630,443 630,478 631,476 904,418',
          '473,353 448.5,359 448.5,360 486,377 628.8,350 630,351.2 630,474.8 631.2,476 904,418',
          '880,200 922,275 922,390',
          '922,420 922,470',
          '940,410 1203.8,356 1205,357.2 1205,465 1206.2,466 1257.5,453',
          '940,410 1203.8,356 1205,357.2 1205,465 1206.2,466 1257.5,453',
          '1257.5,453 1206.2,466 1205,465 1205,357.2 1203.8,356 940,410',
        ],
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
        }
      },
    },
    watch: {
      currentFlowData: {
        handler(newVal, oldVal) {
          this.flowData = newVal
          console.log(this.flowData,"this.flowData 3D 流数据")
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
  .box-container {
    width: 100%;
    height: 100%;
    // overflow: hidden;
    .box-center {
      position: relative;
      left: 46.3%;
      top: 53%;
      transform: translateX(-50%) translateY(-50%);
      width: 1367px;
      height: 768px;
      background-image: url('~@/assets/overview/house-bg.png');
    }
    .box-img {
      width: 100%;
      height: 100%;
      .charge-pile {
        z-index: 1;
        position: absolute;
        left: 318px;
        top: 406px;
        width: 35px;
        height: 55px;
        &-img {
          width: 100%;
          height: 100%;
          cursor: pointer;
          background-image: url('~@/assets/overview/charge-pile.png');
        }
        &-box {
          position: absolute;
          left: -460%;
          top: 0%;
          z-index: 1;
        }
      }
      .groboost {
        z-index: 1;
        position: absolute;
        left: 245px;
        top: 250px;
        width: 35px;
        height: 40px;
        &-img {
          width: 100%;
          height: 100%;
          cursor: pointer;
          background-image: url('~@/assets/overview/groboost.png');
        }
        &-box {
          position: absolute;
          left: -370%;
          top: -100%;
          z-index: 1;
        }
      }
      .panel {
        z-index: 1;
        position: absolute;
        left: 565px;
        top: 75px;
        width: 464px;
        height: 215px;
        &-img {
          width: 100%;
          height: 100%;
          cursor: pointer;
          background-image: url('~@/assets/overview/panel.png');
        }
        &-box {
          position: absolute;
          left: 81%;
          top: 75%;
          z-index: 1;
          &:hover {
            background: linear-gradient(0deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), rgba(52, 55, 61, 0.9);
          }
          .box-label {
            align-items: center;
            cursor: pointer;
            .icon {
              color: rgba(255, 255, 255, 0.9);
            }
          }
        }
      }
      .inverter {
        z-index: 1;
        position: absolute;
        left: 886px;
        top: 380px;
        width: 57.6px;
        height: 57.6px;
        &-img {
          width: 100%;
          height: 100%;
          cursor: pointer;
          background-image: url('~@/assets/overview/inverter.png');
        }
        &-box {
          position: absolute;
          left: -136%;
          top: -48%;
          z-index: 1;
          min-width: 96px !important;
          &:hover {
            background: linear-gradient(0deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), rgba(52, 55, 61, 0.9);
          }
          .box-label {
            align-items: center;
            margin-bottom: 0px;
            cursor: pointer;
            .icon {
              color: rgba(255, 255, 255, 0.9);
            }
          }
        }
        &-gao {
          position: absolute;
          right: -24px;
          bottom: -20px;
          width: 52px;
          height: 52px;
          background-image: url('~@/assets/overview/inverter-gao.png');
        }
        &-point {
          position: absolute;
          left: 11px;
          bottom: 17px;
          width: 10px;
          height: 4px;
          background-color: #000014;
          transform: rotate(347deg);
        }
      }
      .battery {
        z-index: 1;
        position: absolute;
        left: 870px;
        top: 453px;
        width: 80px;
        height: 90px;
        &-img {
          width: 100%;
          height: 100%;
          cursor: pointer;
          background-image: url('~@/assets/overview/battery.png');
        }
        &-box {
          position: absolute;
          left: 0%;
          top: 115%;
          z-index: 1;
          &:hover {
            background: linear-gradient(0deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2)), rgba(52, 55, 61, 0.9);
          }
          .box-label {
            align-items: center;
            cursor: pointer;
            .icon {
              color: rgba(255, 255, 255, 0.9);
            }
          }
        }
      }
      .building {
        z-index: 1;
        position: absolute;
        left: 408px;
        top: 290px;
        width: 40px;
        height: 40px;
        &-img {
          width: 100%;
          height: 100%;
          cursor: pointer;
        }
        &-box {
          position: absolute;
          left: -60%;
          top: -60%;
          z-index: 1;
        }
      }
      .grid {
        z-index: -1;
        position: absolute;
        left: 1175px;
        top: 65px;
        width: 129.34px;
        height: 415.88px;
        transform: rotate(1.07deg);
        &-img {
          width: 100%;
          height: 100%;
          cursor: pointer;
          background-image: url('~@/assets/overview/grid.png');
        }
        &-box {
          position: absolute;
          left: 0%;
          top: 102%;
          z-index: 1;
        }
      }
      // box
      .box {
        min-width: 110px;
        padding: 5px 7px 5px 12px;
        border-radius: 8px;
        background: rgba(52, 55, 61, 0.9);
        box-sizing: border-box;
        border: 1px solid rgba(0, 0, 0, 0.5);
        &-label {
          margin-bottom: 6px;
          font-size: 16px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
        }
        &-data {
          font-size: 20px;
          font-weight: 600;
          color: #ffffff;
          .unit {
            font-size: 16px;
            font-weight: 600;
            color: rgba(255, 255, 255, 0.7);
          }
        }
      }
    }
    .box-svg {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      .circle-load-rect-svg {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
      .g-rect-path {
        fill: none;
        stroke-width: 4;
        stroke-linejoin: miter;
      }
      .g-rect-fill {
        fill: none;
        stroke-width: 4.6;
        stroke-linecap: round;
        stroke-dasharray: 50, 300;
        stroke-dashoffset: -100;
      }
      // 单向流动
      @keyframes lineMove {
        0% {
          stroke-dashoffset: 0;
        }
        100% {
          stroke-dashoffset: -700;
        }
      }
      // 回流
      @keyframes lineBack {
        0% {
          stroke-dashoffset: -700;
        }
        100% {
          stroke-dashoffset: -0;
        }
      }
      .lineMove {
        animation: lineMove 6s cubic-bezier(0, 0, 0.74, 0.74) infinite;
        animation-fill-mode: forwards; /* 保留最后一帧状态 */
      }
      .lineBack {
        animation: lineBack 6s cubic-bezier(0, 0, 0.74, 0.74) infinite;
        animation-fill-mode: forwards; /* 保留最后一帧状态 */
      }
    }
  }
  .box-lost {
    // padding-left: 5px;
    height: 25px;
  }
  .no-wrap {
    white-space: nowrap; /* 禁止换行 */
  }
</style>
