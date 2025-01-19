import request from '@/utils/request'

export function getList(data) {
  return request({
    url: '/plant/getPlantList',
    method: 'post',
    data,
  })
}

//添加编辑电站
export function createOrEditPlant(data) {
  return request({
    url: '/plant/createPlant',
    method: 'post',
    data,
    successNotice: true,
    headers:{
      'Content-Type':'multipart/form-data'
    }
  })
}

export function doDelete(data) {
  return request({
    url: '/plant/delPlant',
    method: 'post',
    data,
    successNotice: true
  })
}

export function getPlantById(data) {
  return request({
    url: '/plant/getPlantById',
    method: 'post',
    data,
  })
}

// 获取所有电站总数据
export function getPlantTotalData(data) {
  return request({
    url: '/plant/getPlantTotalData',
    method: 'post',
    data,
  })
}

// 获取所有电站基本信息
export function getPlantBasicList(data) {
  return request({
    url: '/plant/getPlantBasicList',
    method: 'post',
    data,
  })
}
