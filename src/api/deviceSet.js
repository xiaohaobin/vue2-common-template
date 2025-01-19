import request from '@/utils/request'

// 采集器设置
export function setDatalogParam(data) {
  return request({
    url: '/deviceset/setDatalogParam',
    method: 'post',
    data,
    successNotice: true,
  })
}

// 设备设置 
export function setDeviceParam(data,moduleName) {
  return request({
    url: '/deviceset/' + (moduleName || 'setDeviceParam'),
    method: 'post',
    data,
    successNotice: true,
  })
}

// 新版设备设置 (V4.0.2)
export function newSetDeviceParam(data) {
  return request({
    url: '/deviceset/setDeviceParam',
    method: 'post',
    data,
    successNotice: true,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

// 新版设备读取 (V4.0.2)
export function readDeviceParam(data) {
  return request({
    url: '/deviceset/readDeviceParam',
    method: 'post',
    data,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}
// 
// 读取采集器 
export function readDatalogParam(data) {
  return request({
    url: '/deviceset/readDatalogParam',
    method: 'post',
    data,
  })
}

// 读取逆变器TLX
export function readTLXParam(data) {
  return request({
    url: '/deviceset/readTLXParam',
    method: 'post',
    data,
  })
}

// 读取逆变器MAX
export function readMAXParam(data) {
  return request({
    url: '/deviceset/readMAXParam',
    method: 'post',
    data,
  })
}

// 读取逆变器INV
export function readINVParam(data) {
  return request({
    url: '/deviceset/readINVParam',
    method: 'post',
    data,
  })
}