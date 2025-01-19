import request from '@/utils/request'

// 总览数据和卡片信息
export function getAllI18n(lang) {
  return request({
    url: `openapi/getOssI18n`,
    method: 'get',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
      'Content-Language': lang
    }
  })
}
