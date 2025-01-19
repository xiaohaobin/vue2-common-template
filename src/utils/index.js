import Cookies from 'js-cookie'
// import {requestCDN} from '@/utils/proxyRequest'
import i18n from '@/i18n'

/**
 *
 * @description 格式化时间
 * @param time
 * @param cFormat
 * @returns {string|null}
 */
export function parseTime(time, cFormat) {
  if (arguments.length === 0) {
    return null
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if (typeof time === 'string' && /^[0-9]+$/.test(time)) {
      time = parseInt(time)
    }
    if (typeof time === 'number' && time.toString().length === 10) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay(),
  }
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    if (key === 'a') {
      return ['日', '一', '二', '三', '四', '五', '六'][value]
    }
    if (result.length > 0 && value < 10) {
      value = `0${value}`
    }
    return value || 0
  })
  return time_str
}

/**
 *
 * @description 格式化时间
 * @param time
 * @param option
 * @returns {string}
 */
export function formatTime(time, option) {
  if (`${time}`.length === 10) {
    time = parseInt(time) * 1000
  } else {
    time = +time
  }
  const d = new Date(time)
  const now = Date.now()

  const diff = (now - d) / 1000

  if (diff < 30) {
    return '刚刚'
  } else if (diff < 3600) {
    // less 1 hour
    return `${Math.ceil(diff / 60)}分钟前`
  } else if (diff < 3600 * 24) {
    return `${Math.ceil(diff / 3600)}小时前`
  } else if (diff < 3600 * 24 * 2) {
    return '1天前'
  }
  if (option) {
    return parseTime(time, option)
  } else {
    return `${d.getMonth() + 1}月${d.getDate()}日${d.getHours()}时${d.getMinutes()}分`
  }
}

/**
 *
 * @description 将url请求参数转为json格式
 * @param url
 * @returns {{}|any}
 */
export function paramObj(url) {
  const search = url.split('?')[1]
  if (!search) {
    return {}
  }
  return JSON.parse(`{"${decodeURIComponent(search).replace(/"/g, '\\"').replace(/&/g, '","').replace(/=/g, '":"').replace(/\+/g, ' ')}"}`)
}

/**
 *
 * @description 父子关系的数组转换成树形结构数据
 * @param data
 * @returns {*}
 */
export function translateDataToTree(data) {
  const parent = data.filter((value) => value.parentId === 'undefined' || value.parentId == null)
  const children = data.filter((value) => value.parentId !== 'undefined' && value.parentId != null)
  const translator = (parent, children) => {
    parent.forEach((parent) => {
      children.forEach((current, index) => {
        if (current.parentId === parent.id) {
          const temp = JSON.parse(JSON.stringify(children))
          temp.splice(index, 1)
          translator([current], temp)
          typeof parent.children !== 'undefined' ? parent.children.push(current) : (parent.children = [current])
        }
      })
    })
  }
  translator(parent, children)
  return parent
}

/**
 *
 * @description 树形结构数据转换成父子关系的数组
 * @param data
 * @returns {[]}
 */
export function translateTreeToData(data) {
  const result = []
  data.forEach((item) => {
    const loop = (data) => {
      result.push({
        id: data.id,
        name: data.name,
        parentId: data.parentId,
      })
      const child = data.children
      if (child) {
        for (let i = 0; i < child.length; i++) {
          loop(child[i])
        }
      }
    }
    loop(item)
  })
  return result
}

/**
 *
 * @description 10位时间戳转换
 * @param time
 * @returns {string}
 */
export function tenBitTimestamp(time) {
  const date = new Date(time * 1000)
  const y = date.getFullYear()
  let m = date.getMonth() + 1
  m = m < 10 ? `${m}` : m
  let d = date.getDate()
  d = d < 10 ? `${d}` : d
  let h = date.getHours()
  h = h < 10 ? `0${h}` : h
  let minute = date.getMinutes()
  let second = date.getSeconds()
  minute = minute < 10 ? `0${minute}` : minute
  second = second < 10 ? `0${second}` : second
  return `${y}年${m}月${d}日 ${h}:${minute}:${second}` //组合
}

/**
 *
 * @description 13位时间戳转换
 * @param time
 * @returns {string}
 */
export function thirteenBitTimestamp(time) {
  const date = new Date(time / 1)
  const y = date.getFullYear()
  let m = date.getMonth() + 1
  m = m < 10 ? `${m}` : m
  let d = date.getDate()
  d = d < 10 ? `${d}` : d
  let h = date.getHours()
  h = h < 10 ? `0${h}` : h
  let minute = date.getMinutes()
  let second = date.getSeconds()
  minute = minute < 10 ? `0${minute}` : minute
  second = second < 10 ? `0${second}` : second
  return `${y}年${m}月${d}日 ${h}:${minute}:${second}` //组合
}

/**
 *
 * @description 获取随机id
 * @param length
 * @returns {string}
 */
export function uuid(length = 32) {
  const num = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890'
  let str = ''
  for (let i = 0; i < length; i++) {
    str += num.charAt(Math.floor(Math.random() * num.length))
  }
  return str
}

/**
 *
 * @description m到n的随机数
 * @param m
 * @param n
 * @returns {number}
 */
export function random(m, n) {
  return Math.floor(Math.random() * (m - n) + n)
}

/**
 *
 * @description addEventListener
 * @type {function(...[*]=)}
 */
export const on = (function () {
  return function (element, event, handler, useCapture = false) {
    if (element && event && handler) {
      element.addEventListener(event, handler, useCapture)
    }
  }
})()

/**
 *
 * @description removeEventListener
 * @type {function(...[*]=)}
 */
export const off = (function () {
  return function (element, event, handler, useCapture = false) {
    if (element && event) {
      element.removeEventListener(event, handler, useCapture)
    }
  }
})()

/**
 * 判断当前OSS系统语言环境是否中文
 * @returns {Boolean} 中文为true
 */
export function isChineseForOSSSystem() {
  let lang = Cookies.get('language')
  if (lang) {
    return (lang == 'cn' || lang == 'hk')
  } else {
    // 获取浏览器语言环境的首选语言
    const preferredLanguage = navigator.language || navigator.userLanguage
    // 获取浏览器语言环境的首选语言，简写格式
    const shortPreferredLanguage = preferredLanguage.split('-')[0]
    return shortPreferredLanguage === 'zh'
  }
}

export function getLanguage() {
  let lang = Cookies.get('language')
  if (lang) return lang

  // 获取浏览器语言环境的首选语言
  const preferredLanguage = navigator.language || navigator.userLanguage
  // 获取浏览器语言环境的首选语言，简写格式
  const shortPreferredLanguage = preferredLanguage.split('-')[0]
  return shortPreferredLanguage === 'zh' ? 'cn' : 'en'
}

export function isNumber(value) {
  return !isNaN(value) && /^\d+$/.test(value)
}

/**
 * 获取地址栏所有参数，返回json数据格式
 * @return {Object}
 **/
export function oGetParam() {
  let search = window.location.search
    .replace(/^\s+/, '')
    .replace(/\s+$/, '')
    .match(/([^?#]*)(#.*)?$/) //提取location.search中'?'后面的部分//
  if (!search) {
    return {}
  }
  let searchStr = search[0]
  let searchHash = searchStr.split('&')

  let ret = {}
  for (let i = 0, len = searchHash.length; i < len; i++) {
    //这里可以调用each方法
    let pair = searchHash[i]
    if ((pair = pair.split('='))[0]) {
      let key = window.decodeURIComponent(pair.shift())
      let value = pair.length > 1 ? pair.join('=') : pair[0]

      if (value != undefined) {
        value = window.decodeURIComponent(value)
      }
      if (key in ret) {
        if (ret[key].constructor != window.Array) {
          ret[key] = [ret[key]]
        }
        ret[key].push(value)
      } else {
        ret[key] = value
      }
    }
  }
  return ret
}

const THOUSAND = Math.pow(1000, 1) // 1000
const MILLION = Math.pow(1000, 2) // 1000000
const BILLION = Math.pow(1000, 3) // 1000000000

/**
 * @description y轴偏移量
 * @param {*} yData
 * @returns {Array}
 */
export function getPadding(yData) {
  let xpadding = 40
  let maxVal = Math.max.apply(null, yData)
  let minVal = Math.min.apply(null, yData)
  if (maxVal == `${-Infinity}` || maxVal == `${Infinity}`) {
    maxVal = 0
  }
  if (minVal == `${-Infinity}` || minVal == `${Infinity}`) {
    minVal = 0
  }
  let maxVal1 = Math.max(maxVal, Math.abs(minVal))
  if (maxVal1 > 100) {
    xpadding = 45
  }
  if (maxVal1 > 10000) {
    xpadding = 70
  }
  if (maxVal1 > 100000) {
    xpadding = 85
  }
  if (maxVal1 >= 1000000) {
    xpadding = 90
  }
  if (maxVal1 >= 10000000) {
    xpadding = 100
  }
  if (maxVal1 >= 1000000000) {
    xpadding = 110
  }
  return xpadding
}

/**
 * Echarts 格式化数值和单位
 * @param {Object} data 需要格式话的对象，key叫什么就返回什么
 * @param {String} initialUnit 初始单位，默认为瓦
 * @returns {Object} 处理后的对象
 * @example const { unit, result } = this.formatValueAndUnit({ socList });
 *          const { unit, result } = this.formatValueAndUnit({ activeArr: posiActivePowerList, reactiveArr: reverActivePowerList },'kWh')
 */
export function formatValueAndUnit(data, initialUnit = 'W') {
  let unit = initialUnit
  let arr = []

  // 找到对象中所有数组的最大值和最小值
  for (const key in data) {
    const subArr = data[key]
    if (Array.isArray(subArr) && subArr.length > 0) {
      arr = arr.concat(subArr)
    }
  }

  let maxVal = Math.max(...arr)
  let minVal = Math.min(...arr)

  if (!isFinite(maxVal)) {
    maxVal = 0
  }

  if (!isFinite(minVal)) {
    minVal = 0
  }

  const unitMap = {
    W: ['W', 'kW', 'MW', 'GW'],
    kW: ['', 'kW', 'MW', 'GW'],
    kWh: ['', 'kWh', 'MWh', 'GWh'],
  }

  const unitIndex = unitMap[initialUnit].indexOf(initialUnit)
  for (let i = unitIndex; i < unitMap[initialUnit].length - 1; i++) {
    const divisor = Math.pow(1000, i - unitIndex + 1)
    if (maxVal < divisor && Math.abs(minVal) < divisor) {
      unit = unitMap[initialUnit][i]
      break
    }
  }

  let result = {}
  for (const key in data) {
    const arr = data[key]
    const newArr = arr.map((item, index) => {
      // 初始单位和转换后的单位一致
      if (initialUnit === unit) {
        return Number(Number(item).toFixed(1))
      } else {
        const newUnitIndex = unitMap[initialUnit].indexOf(unit)
        const _divisor = Math.pow(1000, initialUnit === 'W' ? newUnitIndex : newUnitIndex - 1)
        return Number((item / _divisor).toFixed(1))
      }
    })
    result[key] = newArr
  }

  return { unit, result }
}

/**
 * @desc 通过数字获取单位
 * @param {number} value 数值
 * @param {string} unit 初始单位W
 * @return {String} 单位
 * @example getPowerUnitByNumber(0.2); //W
 * @example getPowerUnitByNumber(1000,"kWh"); //MWh
 */
export function getUnitByNumber(value, unit = 'W') {
  if (isNaN(value)) {
    return unit
  }

  const data = {
    W: ['W', 'kW', 'MW', 'GW'],
    Var: ['Var', 'kVar', 'MVar', 'GVar'],
    VA: ['VA', 'kVA', 'MVA', 'GVA'],
    // 千开始的
    kW: ['kW', 'MW', 'GW'],
    kWh: ['kWh', 'MWh', 'GWh'],
    kVar: ['kVar', 'MVar', 'GVar'],
    kVA: ['kVA', 'MVA', 'GVA'],
  }
  const _value = Math.abs(Number(value))
  let res = unit

  if (['W', 'Var', 'VA'].includes(unit)) {
    if (_value < THOUSAND) {
      res = data[unit][0]
    } else if (_value < MILLION) {
      res = data[unit][1]
    } else if (_value < BILLION) {
      res = data[unit][2]
    } else {
      res = data[unit][3]
    }
  } else if (['kW', 'kWh', 'kVar', 'kVA'].includes(unit)) {
    if (_value < THOUSAND) {
      res = data[unit][0]
    } else if (_value < MILLION) {
      res = data[unit][1]
    } else {
      res = data[unit][2]
    }
  }
  return res
}

/**
 * @desc 格式化功率数据(初始数据单位为W）
 * 当为W时，根据数值转成W、kW、MW
 * 当为kWh时，根据数值转成kWh、MWh、GWh
 * 结合getUnitByNumber（）方法显示方法使用
 * @param {Number} value 数值
 * @param {String} unit 传入值的单位
 * @param {Number} decimal 保留几位小数
 * @return {number} 数值
 * @example formatPowerNumber(0.2); // 0.2
 * @example formatPowerNumber(1000); // 1.0
 * @example formatPowerNumber(1000, 'kWh'); // 1.0 -> 此时是MWh
 */
export function formatPowerNumber(value, unit = 'W', decimal = 1) {
  if (isNaN(value)) {
    return 0
  }
  const _value = Math.abs(Number(value))
  let res = _value

  if (['W', 'Var', 'VA'].includes(unit)) {
    if (_value < THOUSAND) {
      res = _value // W
    } else if (_value < MILLION) {
      res = _value / THOUSAND // kW
    } else if (value / BILLION) {
      res = _value / MILLION // MW
    } else {
      res = _value / BILLION // GW
    }
  } else if (['kW', 'kWh', 'kVar', 'kVA'].includes(unit)) {
    if (_value < THOUSAND) {
      res = _value
    } else if (_value < MILLION) {
      res = _value / THOUSAND
    } else {
      res = _value / MILLION
    }
  }
  return res > 0 ? Number((value > 0 ? res : -res).toFixed(decimal)) : Number(res)
}

/**
 * 格式化数字
 * @param {Number|String} [value] - 数字或数字字符串
 * @param {Boolean} [round] - 是否清除后导0
 * @param {Number} [precision=2] - 保留小数位
 * @return {String} 格式化后的字符串
 * @example formatNumber('123456.555'); //"123,456.56"
 *          formatNumber(1.8999, true); //1.9
 *          formatNumber(1.8999, true, 2); //1.9
 *          formatNumber(1.8999, false, 3); //1.900
 */
export function formatNumber(value, round, precision = 2) {
  const num = Number.parseFloat(value)
  if (isNaN(num)) {
    return value
  }
  const minus = num < 0
  let s = Math.abs(num).toFixed(precision), //保留指定小数位
    arr = s.split('.'), //分割整数和小数部分
    trunc = arr[0], //整数部分
    decimal = arr[1], //小数部分
    len = trunc.length,
    left = len % 3, //首个逗号前的位数
    ret = '' //返回的结果

  if (num === 0) {
    ret = Number(ret)
  } else {
    for (let i = len - 1; i >= left; i -= 3) {
      //每3位增加,
      ret = (i > 2 ? ',' : '') + trunc.substr(i - 2, 3) + ret
    }
    ret = (minus ? '-' : '') + trunc.substr(0, left) + ret //整数部分
    if (precision != 0) {
      if (round === true) {
        //清除后导0
        for (let i = decimal?.length - 1; i >= 0; i--) {
          //遍历小数部分
          if (decimal[i] != 0) {
            ret += `.${decimal.substr(0, i + 1)}` //拼接整数部分和小数部分
            break
          }
        }
      } else {
        ret += `.${decimal}`
      }
    }
  }
  return ret
}

/**
 * @desc 防抖，只有当停止操作时才会触发
 * @param {Function} func 函数
 * @param {Number} delay 时间
 * @returns
 */
export function debounce(func, delay) {
  let timer = null

  const _debounce = (...args) => {
    timer && clearTimeout(timer)
    timer = setTimeout(() => {
      func.apply(this, args)
    }, delay)
  }

  _debounce.cancel = () => {
    timer && clearTimeout(timer)
    timer = null
  }

  return _debounce
}

/**
 * @desc 节流，单位时间内只会触发一次，稀释函数的执行频率
 * @param {Function} func 函数
 * @param {Number} delay 防抖时间
 * @returns
 */
export function throttle(func, delay) {
  let prev = 0
  const _throttle = (...args) => {
    const now = Date.now()
    if (now - prev >= delay) {
      func.apply(this, args)
      prev = Date.now()
    }
  }

  return _throttle
}

/**
 * 通过值筛选到对应的数组item
 * @param {String} value
 * @param {String} key
 * @param {Array} list
 * @returns
 */
export function filterItem(value, key, list) {
  return list.filter((item) => item[key] === value)[0]
}

/**
 * 深拷贝
 */
export function deepCopy(obj) {
  if (obj === null || typeof obj !== 'object') {
    return obj
  }

  let copy

  if (obj instanceof Array) {
    copy = []
    for (let i = 0; i < obj.length; i++) {
      copy[i] = deepCopy(obj[i])
    }
  } else {
    copy = {}
    for (let key in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, key)) {
        copy[key] = deepCopy(obj[key])
      }
    }
  }

  return copy
}

/**
 * @description 获取localStorage
 * @param key Storage名称
 */
export function localGet(key) {
  const value = window.localStorage.getItem(key)
  try {
    return JSON.parse(window.localStorage.getItem(key))
  } catch (error) {
    return value
  }
}

/**
 * @description 存储localStorage
 * @param  key Storage名称
 * @param  value Storage值
 */
export function localSet(key, value) {
  window.localStorage.setItem(key, JSON.stringify(value))
}

/**
 * @description 清除localStorage
 * @param key Storage名称
 */
export function localRemove(key) {
  window.localStorage.removeItem(key)
}

/**
 * @desc  Echarts 双Y轴，Y轴数据处理
 * @param {Array} yData1 右侧Y轴数据
 * @param {Array} yData2 左侧Y轴数据
 * @param {Number} rowNum 理想分行数
 * @returns inter1、inter2 newMax1、newMax2、newMin1、newMin2
 */
export function formateInterval(yData1, yData2, rowNum = 10) {
  // 1. 找出最大值 和 最小值
  let max1 = Math.max.apply(null, yData1)
  let max2 = Math.max.apply(null, yData2)
  let min1 = Math.min.apply(null, yData1)
  let min2 = Math.min.apply(null, yData2)

  if (max1 <= 1 || !isFinite(max1)) {
    max1 = 1
  }
  if (max2 <= 1 || !isFinite(max2)) {
    max2 = 1
  }

  if (!isFinite(min1)) {
    min1 = 0
  }
  if (!isFinite(min2)) {
    min2 = 0
  }

  // let rowNum = 10; //理想分行数
  /*极值比例*/
  let rat1 = min1 / max1 || 1
  let rat2 = min2 / max2 || 1

  if (Math.abs(rat1) > 1) {
    rat1 = rat1 < 0 ? -1.5 : 1.5
  }
  if (Math.abs(rat2) > 1) {
    rat2 = rat2 < 0 ? -1.5 : 1.5
  }

  // /*比例大小对比*/
  const ratState = rat1 > rat2

  /*设置极小值*/
  if (ratState) {
    min1 = rat2 * max1
  } else {
    min2 = rat1 * max2
  }
  if (min1 > 0) {
    min1 = 0
  }
  if (min2 > 0) {
    min2 = 0
  }

  //行高取整
  let inter1 = Math.ceil((max1 - min1) / rowNum) || 1
  let inter2 = Math.ceil((max2 - min2) / rowNum) || 1

  // /*对极值微调*/
  //2. 最大值: 向上取整
  let newMax1 = Math.ceil(max1 / inter1) * inter1
  let newMax2 = Math.ceil(max2 / inter2) * inter2
  // 3. 最小值: 向下取整
  let newMin1 = Math.floor(min1 / inter1) * inter1
  let newMin2 = Math.floor(min2 / inter2) * inter2

  //两轴行数是否相等
  const max1RowNum = Math.abs(parseInt(newMax1 / inter1)) //最大值1到0的行数
  const min1RowNum = Math.abs(parseInt(newMin1 / inter1)) //最小值1到0的行数
  const max2RowNum = Math.abs(parseInt(newMax2 / inter2)) //最大值2到0的行数
  const min2RowNum = Math.abs(parseInt(newMin2 / inter2)) //最小值2到0的行数
  let plusNum = 0
  //行数不相等，加上对应行数差值
  if (max1RowNum > max2RowNum) {
    plusNum = (max1RowNum - max2RowNum) * inter2
    newMax2 = newMax2 + plusNum
  }
  if (max1RowNum < max2RowNum) {
    plusNum = (max2RowNum - max1RowNum) * inter1
    newMax1 = newMax1 + plusNum
  }
  if (min1RowNum > min2RowNum) {
    plusNum = (min1RowNum - min2RowNum) * inter2
    newMin2 = newMin2 - plusNum
  }
  if (min1RowNum < min2RowNum) {
    plusNum = (min2RowNum - min1RowNum) * inter1
    newMin1 = newMin1 - plusNum
  }
  if (isNaN(newMax1)) {
    newMax1 = 1
  }
  if (isNaN(newMax2)) {
    newMax2 = 1
  }
  if (isNaN(newMin1)) {
    newMin1 = 0
  }
  if (isNaN(newMin2)) {
    newMin2 = 0
  }

  // 当数据都为0时，设置坐标轴分割间隔
  if (newMax1 === 1 && newMin1 === 0 && newMax2 === 1 && newMin2 === 0) {
    inter1 = 0.2
    inter2 = 0.2
  }

  return {
    inter1,
    inter2,
    newMin1,
    newMin2,
    newMax1,
    newMax2,
  }
}

/**
 * 更新数组对象的值
 * @param {Array} list 数组
 * @param {object} data 接口返回的值
 * @returns Array
 */
export function updateValues(list, data) {
  for (let i = 0; i < list.length; i++) {
    const item = list[i]
    const id = item.id

    if (id && Object.prototype.hasOwnProperty.call(data, id)) {
      item.value = data[id] ? data[id] : 0
    }
  }
}

// 处理连接状态
export function handleStatus(value) {
  const statusMap = {
    '-1': 'outline', // 离线
    0: 'standby', // 待机
    1: 'online', // 在线
    2: 'fault', // 故障
    3: 'upgrade', // 更新
    4: 'charge', // 充电
    5: 'discharge', // 放电
  }
  const textMap = {
    '-1': i18n.t('offline_n_ser'), // 离线
    0: '待机', // 待机
    1: '在线', // 在线
    2: i18n.t('warning_status'), // 故障
    3: '更新', // 更新
    4: '充电', // 充电
    5: '放电', // 放电
  }
  const key = statusMap[value]
  const text = key ? textMap[value] : '--'
  const className = key ? `base-status-${key}` : ''
  return { text, className }
}

// 输出 min 到 max 之间的随机整数
export function getRandomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 随机生成n个长度的数组，值是min到max区间
export function getListByRandomInt(n, min, max) {
  let list = []
  for (let index = 0; index < n; index++) {
    list.push(getRandomInt(min, max))
  }
  return list
}

//随机生成十六进制颜色值
export function randomColor() {
  /*随机产生十六进制的颜色值*/
  let i = 0;
  let str = "#";
  let random = 0;
  let aryNum = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F"];
  for (i = 0; i < 6; i++) {
    random = parseInt(Math.random() * 16);
    str += aryNum[random];
  }
  return str;
}

//重设数据类型
export function resetDataType(obj, dataType) {
  let lang = getLanguage();
  //'application/x-www-form-urlencoded','multipart/form-data','application/json'
  if (dataType == "json") {//,'application/json' json格式
    obj.language = lang;
    var param = JSON.parse(JSON.stringify(obj));
  }
  else if (dataType == "formData") {//'multipart/form-data' formData格式

    var param = new FormData();
    for (var k in obj) {
      param.append('' + k, obj[k])
    }
    param.append('language', lang);
  }
  else {//'application/x-www-form-urlencoded'传统数据（键值对形式）
    var param = new URLSearchParams();
    for (var k in obj) {
      param.append('' + k, obj[k])
    }
    param.append('language', lang);
  }

  return param;
}

/**
 * 根据图片url转为文件对象
 * @param {String} url	文件地址
 * @param {String} imageName 文件名
 * @returns {Promise<unknown>}
 */
export function getImageFileFromUrl(url, imageName) {
  let lastL = url.lastIndexOf('/');
  let fileName = url.slice(lastL + 1);
  imageName = imageName || fileName;

  let lastDoot = url.lastIndexOf('.');
  let imgType = url.slice(lastDoot + 1);
  return new Promise(async (resolve, reject) => {
    let blob = null;
    let xhr = new XMLHttpRequest();

    let res = await requestCDN({
      type: 'get',
      url,
      data: {},
      header: {
        'Accept': 'image/' + imgType,
      },
      responseType: 'blob'
    });
    console.log('读取图片')

    xhr.open("GET", url);
    xhr.setRequestHeader('Accept', 'image/' + imgType);
    xhr.responseType = "blob";
    // 加载时处理
    xhr.onload = () => {
      // 获取返回结果
      blob = xhr.response;
      let imgFile = new File([blob], imageName, { type: 'image/' + imgType });
      // 返回结果
      resolve(imgFile);
    };
    xhr.onerror = (e) => {
      reject(e)
    };
    // 发送
    xhr.send();
  });
}

//空值处理
export function nullToEmpty(obj, str) {
  if (obj == null || obj == undefined || obj == '' || obj == 'null' || obj == 'undefined') {
    return str || '--';
  }
  return obj
}

/**
 *
 * 获取当前静态所有时间
 * @param {String} oTime 时间格式参数
 *  'y-m-d' ==> 年月日
 'm-d' ==> 年月
  'm-d' ==> 月日
  'h-m-s' ==> 时分秒
  'h-m' ==> 时分
  'm-s' ==> 分秒
  'w' ==>星期
  'ZW' ==>中文年月日时分秒
  '' ==>年月日 时分秒
* */
export function getOnTime(oTime) {
  //获取当前具体时间
  let oDate = new Date();
  let nYear = oDate.getFullYear();
  let nMonth = oDate.getMonth() * 1 + 1;
  if (nMonth < 10) nMonth = "0" + nMonth;
  let nDate = oDate.getDate();
  if (nDate < 10) nDate = "0" + nDate;
  let nHours = oDate.getHours();
  let nMinutes = oDate.getMinutes();
  let nSeconds = oDate.getSeconds();

  (nHours < 10) && (nHours = "0" + nHours);
  (nMinutes < 10) && (nMinutes = "0" + nMinutes);
  (nSeconds < 10) && (nSeconds = "0" + nSeconds);

  switch (true) {
    case (oTime === 'y-m-d'):
      return nYear + "-" + nMonth + "-" + nDate;
      break;
    case (oTime === 'y-m'):
      return nYear + "-" + nMonth;
      break;
    case (oTime === 'm-d'):
      return nMonth + "-" + nDate;
      break;
    case (oTime === 'h-m-s'):
      return nHours + ":" + nMinutes + ":" + nSeconds;
      break;
    case (oTime === 'm-s'):
      return nMinutes + ":" + nSeconds;
      break;
    case (oTime === 'h-m'):
      return nHours + ":" + nMinutes;
      break;
    case (oTime === 'y'):
      return nYear;
      break;
    case (oTime === 'd'):
      return nDate;
      break;
    case (oTime === 'w'):
      return "今天是星期" + "日一二三四五六".charAt(new Date().getDay());
      break;
    case (oTime === 'ZW'):
      return nYear + "年" + nMonth + "月" + nDate + "日  " + nHours + ":" + nMinutes + ":" + nSeconds;
      break;
    default:
      return nYear + "-" + nMonth + "-" + nDate + " " + nHours + ":" + nMinutes + ":" + nSeconds;
  }
}

// 根据日期返回开始结束时间(带时分秒)
export function getStartAndEndDate(date) {
  let sDate = date || getOnTime('y-m-d');
  return {
    startTime: sDate + ' 00:00:00',
    endTime: sDate + ' 23:59:59',
  }
}

/**
 * 四舍五入，window对象下的toFixed不精准，所以自定义四舍五入函数
 * @param {String || Number} target 要转化的数字
 * @param {Number} length 保留位数
 */
export function diyToFixed(target, length) {
  let str = target + ''; //将调用该方法的数字转为字符串
  let dot = str.indexOf("."); //找到小数点的位置
  let decimal = str.split(".")[1];

  if (dot != -1) {
    if (decimal.length === length) return str;
    if (decimal.length <= length) { //小数位少于补零
      let n = "";
      for (let i = 0; i < length - decimal.length; i++) {
        n += "0";
      }
      return str + n;
    } else { //小数位多于做四舍五入
      if (Number(decimal[length]) >= 5) {
        let s = parseInt(decimal[length - 1]) + 1;
        let d = decimal.slice(0, length - 1);
        decimal = d + s.toString();
        //decimal = decimal.slice(0,length-1);
        return str.split(".")[0] + "." + decimal;
      } else {
        decimal = decimal.split("").splice(0, length).join("");
        return str.split(".")[0] + "." + decimal;
      }
    }
  } else { //整数补零
    let n = "";
    for (let i = 0; i < length; i++) {
      n += "0";
    }
    return str + "." + n;
  }
}

//数字转千分位
export function toThousands(num) {
  return num.toString().replace(/\d+/, function (n) {
    return n.replace(/(\d)(?=(\d{3})+$)/g, function ($1) {
      return $1 + ",";
    });
  });
}

/**
 * 生成一天每隔n分钟的时分数据，返回数组
 * @param {number} [min=5] 默认每5分钟 1笔
 * @returns {Array}
*/
export function getFiveMinutes(min = 5) {
  let arr = [];
  for (let i = 0; i < 24; i++) {
    for (let j = 0; j < 60; j = j + min) {
      let str = (i < 10 ? '0' + i : i) + ':' + (j < 10 ? '0' + j : j);
      arr.push(str);
    }
  }
  return arr;
}

/**
 * 获取输入范围提示内容字符串
 * @param {Object} item 包含 containMin， containMax ,min, max ,magnification等字段
 * @param {Boolean} isComputedMagnification 是否加入倍率计算
 *
*/
export function getInputRangerText(item, isComputedMagnification) {
  let m = item.magnification || 1;
  let sign_1 = item.containMin ? '[' : '(';
  let sign_2 = item.containMax ? ']' : ')';
  return sign_1 + (isComputedMagnification ? item.min * m : item.min) + ',' + (isComputedMagnification ? item.max * m : item.max) + sign_2;
}

// js 根据年月字段，返回该月份最大天数
export function getMaxDays(year, month) {
  // 确保月份在 1-12 之间
  month = parseInt(month, 10);
  if (month < 1 || month > 12) {
    throw new Error("Invalid month: " + month);
  }

  // 创建日期对象，并设置年份和月份
  const date = new Date(year, month, 0);

  // 获取日期对象的日期，即该月份的最大天数
  return date.getDate();
}

/**
 * 获取数组元素最大值
 * @param {Array} arr 一维数组(里面皆是数字)
 * @return {Number}
 * */
export function getArrayMax(arr) {
  window.Array.prototype.max = function () {
    let max = this[0];
    let len = this.length;
    for (let i = 1; i < len; i++) {
      if (this[i] > max) {
        max = this[i];
      }
    }
    return max;
  }
  return arr.max();
}

// js 根据 格式"HH:mm"的时分字符串，返回时间戳
export function timeStringToTimestamp(timeString) {
  // 将时分字符串解析成时间对象
  const timeParts = timeString.split(':');
  const hours = parseInt(timeParts[0]);
  const minutes = parseInt(timeParts[1]);

  // 创建日期对象，并将时分设置到该日期对象上
  const date = new Date();
  date.setHours(hours);
  date.setMinutes(minutes);
  date.setSeconds(0);
  date.setMilliseconds(0);

  // 返回时间戳
  return date.getTime();
}

/**
 * 获取后台返回国际化词条
 * @return {Object}
 */
export function setI18nData(data) {
  const res = {};
  if (Object.keys(data).length > 0) {
    Object.keys(data).forEach((key) => {
      Object.keys(data[key]).forEach((lang) => {
        if (lang !== 'onlyKey' && lang !== 'status') {
          if (!res[lang]) {
            res[lang] = {};
          }
          res[lang][key] = data[key][lang];
        }
      });
    });
  }
  return res;
}

/**
 * 保持表头和内容不换行
 * @param {string} prop 每列的prop，可传空字符串
 * @param {Array} tableData 表格数据
 * @param {string} title 标题，长内容短的可传标题，默认为空
 * @param {Array} specialProps 特殊字段
 * @param {Array} unitProps 有单位的特殊字段
 * @returns {string} 计算得到的列宽
 * 注：prop和title至少有一个必传
 */
export function flexWidth(prop, tableData, title, specialProps = [], unitProps = []) {
  // 占位最宽的内容
  let columnContent = '';

  // 计算文本宽度的函数
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  context.font = "14px MiSans";
  const measureTextWidth = (text) => context.measureText(text).width;

  // 如果表格数据为空，使用标题的宽度
  if (tableData.length === 0) {
    return `${measureTextWidth(title) + 60}px`;
  }

  // 确定要测量的内容
  if (prop === '' && title) {
    columnContent = title;
  } else {
    const paramList = prop.split(",");
    let maxWidth = 0;
    let index = 0;

    // 找到内容宽度最大的行
    for (let i = 0; i < tableData.length; i++) {
      const currentRowContent = paramList.map(item => (tableData[i][item] || '')).join('');
      const currentRowWidth = measureTextWidth(currentRowContent);
      if (currentRowWidth > maxWidth) {
        maxWidth = currentRowWidth;
        index = i;
      }
    }

    // 从最大宽度的行构建内容
    columnContent = paramList.map(item => (tableData[index][item] || '')).join('');

    // 比较最大宽度与标题宽度
    const titleWidth = measureTextWidth(title || '    '); // 保留四个字符的宽度
    if (maxWidth < titleWidth) {
      columnContent = title || '    '; // 默认四个空格
    }
  }

  // 计算最终列宽
  const finalWidth = measureTextWidth(columnContent);
  // 特殊字段多给一些宽度
  const additionalWidth = specialProps?.includes(prop) ? 120 : unitProps?.includes(prop) ? 80 : 40;
  return `${finalWidth + additionalWidth}px`;
}
   

/**
   * 判断两个数字区间是否存在重叠交叉
   * @param {Object} A 区间对象，如{start:10,end:100}
   * @param {Object} B 区间对象，如{start:100,end:200}
   * */
export function isUnion(A, B) {
  let max = [A.start, B.start];
  let min = [A.end, B.end];
  if (Math.max.apply(null, max) <= Math.min.apply(null, min)) {
    return true;
  } else {
    return false;
  }
}

