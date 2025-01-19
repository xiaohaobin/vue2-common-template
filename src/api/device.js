import request from '@/utils/request'

export function getList(data) {
  return request({
    url: '/device/info/getDevicesList',
    method: 'post',
    data,
  })
}

//编辑设备
export function doEdit(data) {
  return request({
    url: '/device/info/updateDeviceInfo',
    method: 'post',
    data,
    successNotice: true
  })
}

//删除设备
export function doDelete(data) {
  return request({
    url: '/device/info/delDeviceInfo',
    method: 'post',
    data,
    successNotice: true
  })
}

//获取设备列表状态汇总
export function getStatusTotal(data) {
  return request({
    url: '/device/info/getStatusTotal',
    method: 'post',
    data,
  })
}

//获取设备详情-采集器
export function getDatalogInfo(data) {
  return request({
    url: '/device/info/getDatalogInfo',
    method: 'post',
    data,
  })
}

//获取设备详情-TLX 
export function getTlxInfo(data) {
  return request({
    url: '/device/info/getTlxInfo',
    method: 'post',
    data,
  })
}

//获取设备详情-MAX 
export function getMaxInfo(data) {
  return request({
    url: '/device/info/getMaxInfo',
    method: 'post',
    data,
  })
}

//获取设备详情-INV 
export function getInvInfo(data) {
  return request({
    url: '/device/info/getInvInfo',
    method: 'post',
    data,
  })
}

// 根据type参数，获取逆变器，wit spa storage等设备详情信息接口
export function getDeviceInfoByType(type,data) {
  return request({
    url: `/device/info/getDeviceInfo/${type}`,
    method: 'post',
    data,
  })
}

//设备详情-BDC 
export function getBdcInfo(data) {
  return request({
    url: '/device/info/getBdcInfo',
    method: 'post',
    data,
  })
}

//设备详情-BM
export function getBmInfo(data) {
  return request({
    url: '/device/info/getBmInfo',
    method: 'post',
    data,
  })
}

//设备详情-电表
export function getMeterInfo(data) {
  return request({
    url: '/device/info/getMeterInfo',
    method: 'post',
    data,
  })
}

//获取设备当天实时图表数据 参数：{serialNum，parentDeviceType，startTime，endTime}
export function getTodayChartsData(data) {
  return request({
    url: '/device/data/paramDayData',
    method: 'post',
    data,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

//获取设备统计数据 参数：{serialNum}
export function getStatisticsData(data) {
  return request({
    url: '/device/data/lastUpdateData',
    method: 'post',
    data,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

//获取故障日志getEventLog
export function getEventLog(data) {
  return request({
    url: '/device/event/getEventLog',
    method: 'post',
    data,
  })
}

//获取设备类型及其数量
export function getDeivceNumber(data) {
  return request({
    url: '/device/info/getDeivceNumber',
    method: 'post',
    data,
  })
}