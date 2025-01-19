<!-- 参数对比 -->
<template>
  <div class="box-container" v-resize="getMaxHeight">
    <div class="box-left">
      <!-- 搜索框 -->
      <el-input v-model="searchParam.text" class="box-input" :placeholder="$t('search')">
        <svg slot="suffix" class="iconpark-icon icon-search"><use href="#sousuo"></use></svg>
      </el-input>
      <!-- 设备列表 -->
      <el-tree
        ref="tree"
        class="card-tree"
        node-key="id"
        :data="treeData"
        :props="defaultProps"
        :show-checkbox="true"
        :default-expanded-keys="expandedList"
        :filter-node-method="handleFilterNode"
        :check-on-click-node="true"
        @node-click="handleNodeClick"
      >
        <template slot-scope="{ node, data }">
          <!-- 自定义一级目录 -->
          <div class="custom-tree-node flex-center" v-if="data.children && data.children.length > 0">
            <svg class="iconpark-icon mr-5"><use href="#wenjian-den0l19e"></use></svg>
            <span class="label mr-5">{{ node.label }}</span>
            <span>({{ data.children.length }})</span>
          </div>
          <!-- 自定义二级目录 -->
          <div class="custom-tree-node-children" :class="{ 'tree-node-filter': searchParam.text !== '' }" v-else>
            <div class="tree-item flex-function">
              <span class="tree-checkbox flex-center" :style="{ backgroundColor: data.color, color: data.color }" v-show="data.isSelected">
                <svg class="iconpark-icon" :style="{ color: data.color }">
                  <use href="#tishi-chenggong"></use>
                </svg>
              </span>
              <span class="tree-status mr-5" :class="{ 'tree-online': !data.lost }">
                {{ !data.lost ? $t('online_n_ser') : $t('offline') }}
              </span>
              <span class="tree-label" :title="data.alias">{{ data.label }} ({{ data.alias }})</span>
            </div>
            <div class="tree-item flex-function">
              <svg class="iconpark-icon mr-5"><use href="#wenjiantubiao"></use></svg>
              <span>{{ data.datalogSn }}</span>
            </div>
          </div>
        </template>
      </el-tree>
    </div>
    <screen-scroll class="box-scroll" :scrollType="checkedList.length" :maxHeight="modelHeight" :right="45" :top="50">
      <div class="box-right">
        <!-- 时间 -->
        <div class="box-date">
          <div class="btn mr-20">
            <span
              class="btn-item"
              v-for="(item, index) in btnData"
              :key="index"
              :class="{ 'btn-active': item.isActive }"
              @click="handleBtnChange(index)"
            >
              {{ item.title }}
            </span>
          </div>
          <el-date-picker
            v-model="searchParam.time"
            :clearable="false"
            append-to-body
            :disabled="btnData[3].isActive"
            :picker-options="pickerOptions"
            :type="btnData.find((i) => i.isActive).dateType"
            :value-format="btnData.find((i) => i.isActive).format"
            @change="freshData"
          />
        </div>
        <!-- 图表 -->
        <div class="box-chart">
          <compare-chart
            v-if="parameterChartData.yAxisData.length > 0"
            :chartData="parameterChartData"
            :chartTime="searchParam.time"
            :isHour="isHour"
            :isYear="isYear"
          />
          <chartsNoData v-else></chartsNoData>
        </div>
        <!-- 参数列表 -->
        <div class="box-radio" v-show="isHour">
          <compare-checkbox ref="powerRadio" :checked-list="checkedList" @changeRadio="changeRadio" />
        </div>
      </div>
    </screen-scroll>
  </div>
</template>

<script>
  import screenScroll from '@/components/common/screenScroll'
  import compareCheckbox from './compareCheckbox'
  import compareChart from './compareChart'
  import chartsNoData from '@/components/common/chartsNoData'
  import overviewMixin from '@/views/index/components/mixins/overviewMixin.js'
  import {
    paramCompareDevice,
    paramCompareKey,
    paramCompareChartDay,
    paramCompareChartMonth,
    paramCompareChartYear,
    paramCompareChartTotal,
  } from '@/api/overview.js'
  import { mapGetters } from 'vuex'
  import Cookies from 'js-cookie'

  export default {
    name: 'compareCard',
    mixins: [overviewMixin],
    components: {
      screenScroll,
      compareChart,
      compareCheckbox,
      chartsNoData,
    },
    data() {
      return {
        // 搜索参数
        searchParam: {
          text: '',
          time: '',
        },
        // 设备列表
        treeData: [],
        // tree默认结构
        defaultProps: {
          children: 'children',
          label: 'label',
        },
        // 默认展开的父节点
        expandedList: [0],
        // 选中节点列表
        checkedList: [],
        // 选中的设备列表
        checkedSn: [],
        // 选中的设备参数列表
        checkedParams: [],
        // 设备参数列表
        keyData: {},
        // 参数对比数据
        parameterChartData: {
          xAxisData: [],
          isLine: true,
          yAxisData: [],
        },
        // 参数对比按钮
        btnData: [
          {
            title: this.$t('date_sunday_n_ser'), // 日
            dateType: 'date',
            format: 'yyyy-MM-dd',
            isActive: true,
            current: this.$dayjs().format('YYYY-MM-DD'),
          },
          {
            title: this.$t('date_month_n_ser'), // 月
            dateType: 'month',
            format: 'yyyy-MM',
            isActive: false,
            current: this.$dayjs().format('YYYY-MM'),
          },
          {
            title: this.$t('years_n_ser'), // 年
            dateType: 'year',
            format: 'yyyy',
            isActive: false,
            current: this.$dayjs().format('YYYY'),
          },
          {
            title: this.$t('wjd_Overall_n_ser'), // 总
            dateType: 'year',
            format: 'yyyy',
            isActive: false,
            current: this.$dayjs().format('YYYY'),
          },
        ],
        // 时间范围控制
        pickerOptions: {
          disabledDate: (time) => {
            return time.getTime() > new Date().getTime()
          },
        },
        colorData: [],
        // 当前语言
        lang: 'cn',
      }
    },
    computed: {
      ...mapGetters({
        getPlantId: 'overview/getPlantId',
        getPlantInfo: 'overview/getPlantInfo',
      }),
      // 当前选择“时”
      isHour() {
        return this.btnData[0].isActive
      },
      // 当选择“年”
      isYear() {
        return this.btnData[3].isActive
      },
    },
    watch: {
      // 输入关键词过滤
      'searchParam.text'(newVal, oldVal) {
        this.$refs.tree.filter(newVal)
      },
    },
    async created() {
      this.lang = Cookies.get('language') == 'cn' ? 'cn' : 'en'

      this.$utils.localRemove('shine-server-checkedSn')
      this.$utils.localRemove('shine-server-checkedParams')
      this.searchParam.time = this.$dayjs().format('YYYY-MM-DD')

      await this.getCheckParamsList()
      this.colorData = this.$utils.deepCopy(this.colorArr)

      await this.getPlantTree()
      this.setFirst()
      this.freshData()
    },
    mounted() {
      this.$baseEventBus.$on('onRefresh', async (value) => {
        // 重置按钮和时间
        this.btnData.forEach((i, idx) => (i.isActive = idx === 0))
        this.searchParam.time = this.$dayjs().format('YYYY-MM-DD')
        // 清空缓存数据
        this.$utils.localRemove('shine-server-checkedSn')
        this.$utils.localRemove('shine-server-checkedParams')
        this.$utils.localRemove('shine-server-pcData')
        this.parameterChartData = {
          xAxisData: [],
          isLine: this.isHour,
          yAxisData: [],
        }
        // 清空选中节点列表
        this.checkedList = []
        this.checkedSn = []
        this.checkedParams = []
        this.$refs.tree.setCheckedKeys([])
        // 发起请求刷新
        this.getCheckParamsList()
        this.colorData = this.$utils.deepCopy(this.colorArr)
        await this.getPlantTree()
        this.setFirst()
        this.freshData()
      })
    },
    beforeDestroy() {
      this.$baseEventBus.$off('onRefresh')
    },
    methods: {
      // 搜索过滤
      handleFilterNode(value, data) {
        if (!value) return true
        return data.label.indexOf(value) !== -1
      },
      // 获取设备下的参数列表
      async getCheckParamsList() {
        try {
          const res = await paramCompareKey()
          if (+res.code !== 200) return
          Object.keys(res.data).forEach((i) => {
            this.keyData[i] = res.data[i].map((it) => {
              return {
                ...it,
                label: it[this.lang],
                value: it.key,
              }
            })
          })
        } catch (error) {
          console.warn(error)
        }
      },
      // 获取tree数据
      async getPlantTree() {
        try {
          const res = await paramCompareDevice({
            accountName: this.getPlantInfo.accountName || '',
            plantId: this.getPlantId,
          })
          if (+res.code !== 200) return
          const data = []
          Object.keys(res.data).forEach((i, index) => {
            // TODO: 未适配的设备跳过
            // const noList = ['max']
            // if (noList.includes(i)) return
            data.push({
              id: index,
              label: i,
              paramType: i,
              count: res.data[i].length,
              children: res.data[i].map((it) => {
                return {
                  id: it.serialNum,
                  label: it.serialNum,
                  type: it.deviceType,
                  datalogSn: it.datalogSn,
                  paramType: it.deviceType,
                  address: it.address,
                  time: it.timeServer,
                  selfDeviceType: it.selfDeviceType,
                  alias: it.alias,
                  lost: it.lost,
                  isSelected: false,
                  color: '',
                }
              }),
            })
          })

          // 排序处理
          this.treeData = await this.handleTreeDataSort(data)
        } catch (error) {
          console.info(error)
        }
      },
      // tree数据排序，在线数量越多越靠前
      handleTreeDataSort(data) {
        // 计算在线数量
        let arr = data.map((item) => {
          return {
            ...item,
            lostCount: item.children.filter((i) => !i.lost).length,
          }
        })

        // 根据在线数量排序
        let sortArr = arr.sort((a, b) => b.lostCount - a.lostCount)

        // 在线的设备在前面
        let res = sortArr.map((item, index) => {
          const inData = []
          const noData = []
          delete item.lostCount
          item.children.forEach((el) => {
            !el.lost ? inData.push(el) : noData.push(el)
          })
          return {
            ...item,
            id: index,
            children: [...inData, ...noData],
          }
        })
        return res
      },
      // 获取父节点label
      getParentNode(nodeId, data) {
        let parentNode = null
        data.forEach((item) => {
          if (item.children?.length > 0) {
            if (item.children?.some((child) => child.id === nodeId)) {
              parentNode = item.label
            } else if (!parentNode) {
              parentNode = this.getParentNode(nodeId, item.children)
            }
          }
        })
        return parentNode
      },
      // 点击文字选中节点
      handleNodeClick(data) {
        // 设备选中切换
        const index = this.checkedList.findIndex((i) => i.id === data.id)
        if (index > -1) {
          this.colorData.splice(0, 0, data.color)
          this.$refs.tree.setChecked(data, false)
        } else {
          if (this.checkedList.length > 9) {
            this.$baseAlert(this.$t('dhVxPPRk_iIIYcDNb_RSlzU'), this.$t('tips_n_ser')) //'最多只能比较10种设备', '提示信息'
            this.$refs.tree.setChecked(data, false)
            return
          } else {
            this.$refs.tree.setChecked(data, true)
          }
        }

        // 当按钮是日月年，不能选择电表参数
        if (!this.btnData[0].isActive && data.type === 'meter') {
          this.$baseAlert(this.$t('wHEWBofV_SlCriQwb_LoUAp'), this.$t('tips_n_ser')) //'当前设备只能比较日参数！', '提示信息'
          this.$refs.tree.setChecked(data, false)
          return
        }

        // 节点数据处理
        !data.children && this.handleChecked(data)
      },
      // 处理选中的节点数据
      async handleChecked(currentData) {
        // 重新处理tree数据，设置选中状态和复选框颜色
        let colorObj = ''
        if (!currentData.isSelected) {
          colorObj = this.colorData.splice(0, 1)
        }
        this.treeData.forEach((item) => {
          item.children.forEach((i) => {
            if (i.id == currentData.id) {
              i.isSelected = !i.isSelected
              i.color = colorObj[0] || ''
            }
          })
        })

        // 当前选中的节点数据处理
        const arr = []
        const nodeData = this.$refs.tree.getCheckedNodes(true, true)
        nodeData.forEach((el) => {
          let parentNode = this.getParentNode(el.id, this.treeData)
          arr.push({
            id: el.id,
            label: el.label,
            value: el.type,
            alias: el.alias,
            color: el.color,
            paramType: el.paramType,
            parentLabel: parentNode,
            children: this.keyData[el.type],
          })
        })

        // 数组转换成便于解构的形式, 加入选中节点列表
        const currentArr = []
        const checkedArr = []
        arr.forEach((i) => {
          if (i.id === currentData.id) {
            currentArr.push({
              id: i.id,
              sn: i.label,
              label: i.parentLabel,
              type: i.value,
              alias: i.alias,
              color: i.color,
              paramType: i.paramType,
              list: i.children?.map((it) => {
                return {
                  label: it.label,
                  value: it.value,
                  key: it.key,
                  unit: it.unit,
                  color: i.color,
                  selected: this.hasParams(i.label, it),
                }
              }),
            })
          } else {
            checkedArr.push({
              id: i.id,
              sn: i.label,
              label: i.parentLabel,
              type: i.value,
              alias: i.alias,
              color: i.color,
              paramType: i.paramType,
              list: i.children?.map((it) => {
                return {
                  label: it.label,
                  value: it.value,
                  key: it.key,
                  unit: it.unit,
                  color: i.color,
                  selected: this.hasParams(i.label, it),
                }
              }),
            })
          }
        })
        this.checkedList = [...checkedArr, ...currentArr]

        // 当存在新勾选的设备，将新增的设备Sn加入缓存列表
        this.checkedSn = this.checkedList.map((i) => i.sn)
        const snList = this.$utils.localGet('shine-server-checkedSn') || []
        if (this.checkedSn.length < snList.length) {
          // 删除本次反选的设备
          snList.forEach((i) => {
            !this.checkedSn.includes(i) && this.deleteChartDataByValue(i, 'sn')
          })
          // 删除本次反选的设备下的参数
          const localCheckedParams = this.$utils.localGet('shine-server-checkedParams') || []
          const list = localCheckedParams?.filter((i) => this.checkedSn.includes(i.sn))
          this.checkedParams = list
          this.$utils.localSet('shine-server-checkedParams', list)
        }

        // 完成操作，更新本地缓存设备Sn列表
        this.$utils.localSet('shine-server-checkedSn', this.checkedSn)

        // 选中节点，时间是日月年，获取Echarts数据
        if (this.checkedList.length > 0 && !this.isHour) {
          this.freshData()
        }
      },
      // 判断当前参数是否在缓存中
      hasParams(sn, node) {
        const localCheckedParams = this.$utils.localGet('shine-server-checkedParams') || []
        const hasOne = localCheckedParams.find((i) => i.sn === sn && i.label === node.label)
        if (hasOne) return true
        return false
      },
      // 时间按钮切换
      handleBtnChange(index) {
        // 当设备列表中有电表时或者多个设备只能比较时，只能比较日参数
        const arr = this.checkedList.map((item) => item.type)
        const arrSet = [...new Set(arr)]
        if (index !== 0 && (arrSet.some((i) => i === 'meter') || arrSet.length > 1)) {
          this.$baseAlert(this.$t('wHEWBofV_SlCriQwb_LoUAp'), this.$t('tips_n_ser')) //'当前设备只能比较日参数！', '提示信息'
          return
        }
        // 切换按钮和时间
        this.btnData.forEach((i, idx) => {
          i.isActive = idx === index
        })
        const { current } = this.btnData.find((i) => i.isActive)
        this.searchParam.time = current
        // 切换事件时，清空缓存数据
        this.$utils.localRemove('shine-server-pcData')
        this.parameterChartData = {
          xAxisData: [],
          isLine: this.isHour,
          yAxisData: [],
        }
        // 获取图表数据
        this.freshData()
      },
      // 获取子组件选择的复选框选项数据
      async changeRadio(node) {
        // 选中参数加入缓存，取消后移除数据和图表数据
        if (!this.isHour) return
        if (node.self.selected) {
          // 获取本地缓存
          const localChartData = this.$utils.localGet('shine-server-pcData') || {}
          const localCheckedParams = this.$utils.localGet('shine-server-checkedParams') || []

          // 同类型的参数才能比较
          const list = localCheckedParams?.filter((i) => i.unit === node.self.unit)
          const yAxisData = localChartData?.yAxisData?.filter((i) => i.unit === node.self.unit)
          if (yAxisData && yAxisData.length < 1) {
            // 不是同类型参数时清除缓存图表数据，更新参数列表
            this.$utils.localRemove('shine-server-pcData')
            this.checkedList = this.checkedList.map((i) => {
              return {
                ...i,
                list: i.list.map((it) => {
                  return {
                    ...it,
                    selected: i.sn === node.sn && it.key === node.self.key,
                  }
                }),
              }
            })
          }

          // 当前选中的参数
          const obj = {
            alias: node.alias,
            key: `${node.sn}-${node.self.key}`,
            label: node.self.label,
            params: node.self.value,
            sn: node.sn,
            type: node.paramType,
            unit: node.self.unit,
          }
          this.checkedParams = [...list, obj]
          await this.$utils.localSet('shine-server-checkedParams', this.checkedParams)
          await this.insertData(obj)
        } else {
          // 复选框取消勾选，移除数据和图表数据
          const key = `${node.sn}-${node.self.key}`
          const list = this.checkedParams.filter((i) => i.key !== key)
          this.checkedParams = list
          this.$utils.localSet('shine-server-checkedParams', list)
          this.deleteChartDataByValue(key, 'key')
        }
      },
      // 获取默认勾上tree数据第一个设备的第一个参数
      setFirst() {
        const localCheckedSn = this.$utils.localGet('shine-server-checkedSn') || []
        const localCheckedParams = this.$utils.localGet('shine-server-checkedParams') || []

        let allSn = []
        this.treeData.forEach((i) => {
          i.children.forEach((it) => {
            allSn.push({
              ...it,
              sn: it.id,
              type: it.type,
            })
          })
        })
        if (!allSn.length) return
        if (!localCheckedSn.length) {
          const firstSn = allSn[0].sn
          this.$utils.localSet('shine-server-checkedSn', [firstSn])
        }

        // 第一个设备的设备类型
        const type = allSn[0].type
        // 判断参数项是否存在
        if (this.keyData[type] === undefined || this.keyData[type] === null || this.keyData[type].length === 0) return
        if (!localCheckedParams.length) {
          const { sn, type, alias } = allSn[0]
          const { label, value, unit } = this.keyData[type][0]
          let obj = {
            alias,
            key: `${sn}-${value}`,
            label,
            params: value,
            sn,
            type,
            unit,
          }
          this.$utils.localSet('shine-server-checkedParams', [obj])
        }
        // 默认点击选中
        this.handleNodeClick(allSn[0])
      },
      // 因为重新进来，数据不是即时请求，需要清除本地缓存中的chart数据，重新取缓存中的设备，进行批量获取
      freshData() {
        // 重置对应的时间
        let btnDataCopy = this.$utils.deepCopy(this.btnData)
        btnDataCopy.forEach((i) => {
          i.isActive && (i.current = this.searchParam.time)
        })
        this.btnData = btnDataCopy

        // 清空缓存图表数据
        this.$utils.localRemove('shine-server-pcData')

        /**
         * 根据当前treeData重置本地缓存
         * 首先缓存中的设备跟参数有可能不是最新的，先获取所有treeData的设备同步本地缓存
         * 然后触发freshData都会更新可用的sn跟params了
         * /
        /*start */
        const allSn = []
        this.treeData.forEach((i) => i.children.forEach((it) => allSn.push(it.id)))

        // 本地缓存的Sn数据
        const currentLocalSn = []
        const localCheckedSn = this.$utils.localGet('shine-server-checkedSn') || []
        allSn.forEach((i) => localCheckedSn.includes(i) && currentLocalSn.push(i))
        this.checkedSn = currentLocalSn

        // 本地缓存的参数项数据
        const localCheckedParams = this.$utils.localGet('shine-server-checkedParams') || []
        this.checkedParams = localCheckedParams.filter((i) => currentLocalSn.includes(i.sn))
        currentLocalSn.length > 0 && this.$refs.tree.setCheckedKeys(currentLocalSn)
        /*end */

        this.$nextTick(() => {
          this.checkedList = []
          this.treeData.forEach((i) => {
            i.children.forEach((it) => {
              // 将本地缓存的节点加入checkedList列表
              if (localCheckedSn.includes(it.id)) {
                let listKeys = this.keyData[it.type]?.map((k) => {
                  return {
                    label: k.label,
                    value: k.value,
                    key: k.key,
                    unit: k.unit,
                    color: it.color,
                    selected: this.checkedParams.some((i) => i.key === `${it.id}-${k.value}`),
                  }
                })

                this.checkedList.push({
                  ...it,
                  sn: it.label,
                  label: it.paramType,
                  list: listKeys,
                })
              }
            })
          })

          // 批量请求
          if (this.btnData[0].isActive) {
            this.checkedParams.forEach(async (i) => {
              await this.insertData(i)
            })
          } else {
            this.checkedList.forEach(async (i) => {
              await this.insertData(i)
            })
          }
        })
      },
      // 往chartData中加入数据
      async insertData(val) {
        const returnData = await this.makeRequestByParams(val)
        returnData.forEach((i) => {
          this.singleInsert(i, val)
        })
      },
      // 往chartData中移除数据
      deleteChartDataByValue(val, type) {
        let pcChartData = this.$utils.deepCopy(this.parameterChartData)
        let total = pcChartData?.yAxisData

        if (type === 'sn') {
          // 如果是按左侧选择的设备去除
          total = total.filter((i) => i.sn !== val)
          this.checkedList = this.checkedList.filter((i) => i[type] !== val)
          this.$refs.powerRadio.removeNode(val)
        } else {
          // 按照右侧选择的参数去除
          total = total.filter((i) => i.key !== val)
        }

        // 更新图表数据
        const keyList = total.map((i) => i.key)
        if (!keyList.length) {
          pcChartData = {
            xAxisData: [],
            isLine: this.isHour,
            yAxisData: [],
          }
        } else {
          pcChartData.yAxisData = total
        }

        // 更新缓存
        this.parameterChartData = pcChartData
        this.$utils.localSet('shine-server-pcData', pcChartData)
      },
      // 按参数请求
      async makeRequestByParams(val) {
        try {
          let time = this.searchParam.time
          let res = ''
          if (this.btnData[0].isActive) {
            //日
            res = await paramCompareChartDay({
              serialNum: val.sn,
              parentDeviceType: val.type,
              startTime: this.$dayjs(time).format('YYYY-MM-DD HH:mm:ss'),
              endTime: this.$dayjs(time).format('YYYY-MM-DD 23:59:59'),
              params: this.getParamsValueByKey(val.params), // 根据时段处理传入的参数
            })
          } else if (this.btnData[1].isActive) {
            // 月
            res = await paramCompareChartMonth({
              plantId: this.getPlantId,
              serialNum: val.id,
              month: time.split('-')[1] * 1,
              year: time.split('-')[0] * 1,
            })
          } else if (this.btnData[2].isActive) {
            // 年
            res = await paramCompareChartYear({
              plantId: this.getPlantId,
              serialNum: val.id,
              year: time,
            })
          } else if (this.btnData[3].isActive) {
            // 总
            const recentFiveYear = Array.from({ length: 5 }, (_, i) => time - i).reverse()
            res = await paramCompareChartTotal({
              plantId: this.getPlantId,
              serialNum: val.id,
              years: recentFiveYear,
            })
          }
          if (+res.code !== 200) return

          // 返回带参数的图表数据
          return [
            {
              keyName: val.params,
              value: res.data,
            },
          ]
        } catch (err) {
          console.warn(err)
        }
      },
      // 根据所选时段返回对应params
      getParamsValueByKey(key) {
        // 日
        if (this.btnData[0].isActive) {
          return [key]
        } else {
          // 月，年，总
          return [key]
        }
      },
      // 单个插入
      singleInsert(keyMap, deviceInfo) {
        const { keyName, value } = keyMap

        // 返回值数据处理，如果接口返回空数据，则此次请求不处理
        const returnKeyList = Array.isArray(value) ? value : Object.keys(value)
        if (!returnKeyList.length) return

        // 缓存的图表数据
        const localPcData = this.$utils.localGet('shine-server-pcData') || {}
        const localXAxisData = localPcData?.xAxisData || []
        const localYAxisData = localPcData?.yAxisData || []
        const keyArr = localXAxisData.length > returnKeyList.length ? localXAxisData : returnKeyList

        // 当缓存中的数据没有新数据长时，重新遍历缓存数据
        if (localXAxisData.length < returnKeyList.length) {
          let localPcDataArr = {
            xAxisData: keyArr,
            isLine: this.isHour,
            yAxisData: localYAxisData?.map((i) => {
              return {
                ...i,
                value: keyArr?.map((it, ind) => {
                  let val = ''
                  localXAxisData.forEach((el, k) => {
                    if (el === it) {
                      val = i.value.find((ele, elIndex) => elIndex === k)
                    }
                  })
                  return val ? val : null
                }),
              }
            }),
          }
          this.$utils.localRemove('shine-server-pcData')
          this.$utils.localSet('shine-server-pcData', localPcDataArr)
        }

        // 当X轴长度不一致时，使用缓存中xAxisData来补充，没有数据则为null
        let list = keyArr.map((item) => {
          return {
            name: item,
            value: value[item] ? (keyName ? value[item][keyName] : value[item]) : null,
          }
        })

        // 处理数据
        const xData = []
        const yData = []
        list.forEach((i) => {
          xData.push(i.name)
          yData.push(Number(i.value))
        })
        const pData = {
          xAxisData: xData,
          isLine: this.isHour,
          yAxisData: this.sortYData(yData, {
            sn: deviceInfo.sn ? deviceInfo.sn : deviceInfo.id,
            name: deviceInfo.list ? this.$t('power_generation_tow_n_ser') : deviceInfo.label, //'发电量'
            alias: deviceInfo.alias,
            unit: deviceInfo.unit ? deviceInfo.unit : 'kWh',
            key: deviceInfo.key ? deviceInfo.key : deviceInfo.paramType,
          }),
        }
        // 缓存数据
        this.$utils.localSet('shine-server-pcData', pData)
        this.parameterChartData = pData
        return pData
      },
      // 插入新设备、新参数时组装数据
      sortYData(yData, attr) {
        let pcData = this.$utils.localGet('shine-server-pcData') || {}
        const single = {
          name: attr.name,
          sn: attr.sn,
          unit: attr.unit,
          alias: attr.alias,
          key: attr.key, // 勾选参数项时，是否为同类型的参数，用key来区分
          value: yData,
        }
        let returnData = null
        if (!pcData.yAxisData) {
          // 缓存中没有数据，直接返回新数据
          returnData = [single]
        } else {
          // 缓存中有数据，去重后在返回
          returnData = [...pcData.yAxisData, single]
        }
        return returnData
      },
    },
  }
</script>

<style lang="scss" scoped>
  .box-container {
    display: flex;
    width: 100%;
    height: 100%;
    background-color: #ffffff;
    box-sizing: border-box;
    .box-left {
      padding: 24px;
      width: 383px;
      border-right: 1px solid rgba(0, 0, 0, 0.08);
      box-sizing: border-box;
      ::v-deep {
        .el-input.box-input {
          margin-bottom: 18px;
          .el-input__inner {
            background: #e6e8eb;
          }
          .el-input__suffix,
          .el-input__suffix-inner {
            height: 32px;
            line-height: 32px;
          }
          .icon-search {
            margin-right: 10px;
            // margin-top: 7px;
            color: #000000;
          }
        }
        .el-tree.card-tree {
          width: 100%;
          height: calc(100% - 50px);
          max-height: calc(100% - 50px);
          max-width: 334px;
          overflow: auto;
          background-color: transparent;
          // 一级节点
          .el-tree-node__content {
            label.el-checkbox {
              display: none;
            }
            &:hover {
              background-color: #eef1ec;
            }
          }
          // 子节点
          .el-tree-node__children {
            .is-leaf.el-tree-node__expand-icon.el-icon-caret-right {
              display: none;
            }
            .el-tree-node {
              width: 100%;
              height: 60px;
              &:hover {
                background-color: #eef1ec;
              }
              .el-tree-node__content {
                height: 100%;
                width: 100%;
                padding-left: 0px !important;
              }
            }
          }
          // 自定义一级节点内容样式
          .custom-tree-node {
            font-size: 14px;
            font-weight: bold;
            color: rgba(0, 0, 0, 0.9);
          }
          // 自定义子节点样式
          .custom-tree-node-children {
            padding: 5px 0px;
            height: 100%;
            width: 100%;
            line-height: 100%;
            padding-left: 46px;
            box-sizing: border-box;
            .tree-item {
              align-items: center;
              margin-bottom: 2px;
              height: 25px;
              font-size: 14px;
              color: rgba(0, 0, 0, 0.9);
              &:first-child {
                position: relative;
                max-width: 288px;
                .tree-checkbox {
                  align-items: center;
                  position: absolute;
                  top: 5px;
                  left: -22px;
                  width: 16px;
                  height: 16px;
                  border-radius: 2px;
                  box-sizing: border-box;
                }
                .tree-status {
                  // width: 40px;
                  // height: 20px;
                  min-width: 40px;
                  padding: 0 5px;
                  line-height: 17px;
                  text-align: center;
                  border-radius: 13px;
                  font-size: 12px;
                  color: #999999;
                  border: 1px solid #999999;
                  box-sizing: border-box;
                }
                .tree-online {
                  color: $base-color-default;
                  border: 1px solid $base-color-default;
                }
                .tree-label {
                  font-weight: bold;
                  overflow: hidden;
                  text-overflow: ellipsis;
                  white-space: nowrap;
                }
              }
              &:last-child {
                margin-bottom: 0;
                font-size: 12px;
                color: rgba(0, 0, 0, 0.7);
              }
            }
          }
          .tree-node-filter {
            background-color: #fdffa6 !important;
          }
        }
      }
    }
    .box-scroll {
      width: calc(100% - 384px);
      height: 100%;
      overflow-y: auto;
      &::-webkit-scrollbar {
        width: 0;
      }
      .box-right {
        padding: 24px;
        width: 100%;
        box-sizing: border-box;
        .box-date {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          margin-bottom: 20px;
          // 时间按钮
          .btn {
            display: flex;
            padding: 3px;
            gap: 0 5px;
            border-radius: 6px;
            background: #e6e8eb;
            &-item {
              padding: 0px 10px;
              height: 26px;
              line-height: 26px;
              border-radius: 4px;
              font-size: 12px;
              cursor: pointer;
              color: rgba(0, 0, 0, 0.7);
              box-sizing: border-box;
              &:hover {
                font-weight: bold;
                color: rgba(0, 0, 0, 0.9);
                background: #ffffff;
              }
            }
            &-active {
              font-weight: bold;
              color: rgba(0, 0, 0, 0.9);
              background: #ffffff;
            }
          }
          // 日期
          ::v-deep .el-date-editor {
            width: 150px;
            .el-picker-panel {
              position: absolute;
              z-index: 2;
            }
            .el-input__inner {
              width: 150px;
              font-size: 14px;
              font-weight: bold;
              color: rgba(0, 0, 0, 0.9);
              background-color: transparent;
            }
          }
        }
        .box-chart {
          width: 100%;
          height: 400px;
          margin-bottom: 20px;
        }
        .box-radio {
          width: 100%;
          height: calc(100% - 472px);
        }
      }
    }
  }
</style>
