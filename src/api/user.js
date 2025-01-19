import request from '@/utils/request'
import { encryptedData, decryptedData } from '@/utils/encrypt'
import { loginRSA, tokenName } from '@/config'

export async function login(data) {
  if (loginRSA) {
    data = await encryptedData(data)
  }
  // console.info(data,"加密的data")
  return request({
    url: '/login',
    method: 'post',
    data,
    headers:{
      'Content-Type':'application/json;charset=UTF-8'
    }
  })
}

export function getUserInfo(accessToken) {
  return request({
    url: '/userInfo',
    method: 'post',
    data: {
      [tokenName]: accessToken,
    },
  })
}

export function logout() {
  return request({
    url: '/logout',
    method: 'post',
    // headers:{
    //   'Content-Type':'application/json;charset=UTF-8'
    // }
  })
}

export function register() {
  return request({
    url: '/register',
    method: 'post',
  })
}
