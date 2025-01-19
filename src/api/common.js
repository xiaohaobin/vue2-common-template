import request from '@/utils/request'

// cdn上传图片
export function uploadImg(data) {
  return request({
    url: '/system/oss/uploadPlantImg',
    method: 'post',
    data,
    headers:{
      'Content-Type':'multipart/form-data'
    }
  })
}

//读取所有电站列表
export function getPlantListTitle() {
  return request({
    url: '/index/getPlantListTitle',
    method: 'post',   
  })
}

// 获取电站下树结构
export function getPlantTree(data) {
  return request({
    url: '/device/info/getPlantTree',
    method: 'post',
    data,
  })
}

// 获取电站下所有设备
export function getPlantDevices(data) {
  return request({
    url: '/device/info/getPlantDevices',
    method: 'post',
    data,
  })
}
