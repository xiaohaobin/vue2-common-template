import request from '@/utils/request'

// 添加采集器
export function addDatalog(data) {
  return request({
    url: '/datalog/addDatalog',
    method: 'post',
    data,
    successNotice: true,
  })
}


// 编辑采集器
export function editDatalog(data) {
  return request({
    url: '/datalog/editDatalog',
    method: 'post',
    data,
    successNotice: true,
  })
}

// 删除采集器
export function delDatalog(data) {
  return request({
    url: '/datalog/delDatalog',
    method: 'post',
    data,
    successNotice: true,
  })
}