import request from '@/utils/request'

// 删除子项
export function doDelete(data) {
    return request({
      url: '/intelligent/deleteIntelligentDevice',
      method: 'post',
      data,
      successNotice: true
    })
 }

//  禁用启用子项
export function setDisabledItem(data) {
  return request({
    url: '/intelligent/enableOrDisableIntelligentDevice',
    method: 'post',
    data,
    successNotice: true
  })
}

//  获取不同电价来源所对应的区域
export function getRegionMap(data) {
  return request({
    url: '/intelligent/getRegionMap',
    method: 'get',
    data,
  })
}

//获取电站下支持智能调度的设备
export function supportScheduleDeviceList(data) {
  return request({
    url: '/intelligent/supportScheduleDeviceList',
    method: 'post',
    data,
  })
}

// 保存或更新电站下支持智能调度的设备[第一步骤]
export function saveIntelligentDevice(data) {
  return request({
    url: '/intelligent/saveIntelligentDevice',
    method: 'post',
    data,
    // successNotice: true,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

// 保存电价来源和税费信息[第2步骤]
export function addRates(data) {
  return request({
    url: '/intelligent/addRates',
    method: 'post',
    data,
    // successNotice: true,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

// 保存调度模式[第3步骤]
export function addScheduleMode(data) {
  return request({
    url: '/intelligent/addScheduleMode',
    method: 'post',
    data,
    successNotice: true,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

//获取oc的取电馈电电价 octopus
export function getPriceMapByOctopus(data) {
  return request({
    url: '/intelligent/getPriceMap',
    method: 'get',
    data,
  })
}

//获取用户下已添加的调度设备信息
export function listIntelligentDevice(data) {
  return request({
    url: '/intelligent/listIntelligentDevice',
    method: 'post',
    data,
  })
}

// AI计划图表
export function smartPlanningChart(data) {
  return request({
    url: '/intelligent/smartPlanningChart',
    method: 'post',
    data,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

// 收益 revenueChart
export function revenueChart(data) {
  return request({
    url: '/intelligent/revenueChart',
    method: 'post',
    data,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

// 电价走势 
export function priceChart(data) {
  return request({
    url: '/intelligent/priceChart',
    method: 'post',
    data,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

// 获取电站已添加的调度设备信息(第一步骤已保存数据)
export function getIntelligentDevice(data) {
  return request({
    url: '/intelligent/getIntelligentDevice',
    method: 'post',
    data,
  })
}

// 获取税费信息(第二步骤已保存数据)
export function getRates(data) {
  return request({
    url: '/intelligent/getRates',
    method: 'post',
    data,
  })
}

// 获取调度模式信息(第三步骤已保存数据)
export function getScheduleMode(data) {
  return request({
    url: '/intelligent/getScheduleMode',
    method: 'post',
    data,
  })
}