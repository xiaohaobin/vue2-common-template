import Vue from 'vue'
import axios from 'axios'
import {
    baseURL,
    contentType,
    debounce,
    invalidCode,
    loginInterception,
    noPermissionCode,
    requestTimeout,
    successCode,
    tokenName,
    requestHeaderField,
    cdnBaseUrl,
  } from '@/config'
  
  import i18n from '@/i18n'
  import store from '@/store'

  import qs from 'qs'
  import router from '@/router'
  import { isArray } from '@/utils/validate'


import xhb from "@/utils/xhb.plugin.js";//自定义的
// console.log("request.js",xhbCom)
import Cookies from 'js-cookie'
import { Loading,Message } from 'element-ui';//element UI



let loadingInstance
// console.log(i18n.messages[i18n.locale],"i18n")
let t = i18n.messages[i18n.locale];//語言配置


// async function loadStore() {
//   let store = require('@/store');
//   return store
// }

// const store = await loadStore();
/**
 * 
 * @description 处理code异常
 * @param {*} code
 * @param {*} msg
 */
const handleCode = (code, msg) => {
  switch (code) {
    case invalidCode:
      Vue.prototype.$baseMessage(msg || `后端接口${code}异常`, 'error')
      store.dispatch('user/resetAccessToken').catch(() => {})
      if (loginInterception) {
        location.reload()
      }
      break
    case noPermissionCode:
      router.push({ path: '/401' }).catch(() => {})
      break
    default:
      Vue.prototype.$baseMessage(msg || `后端接口${code}异常`, 'error')
      break
  }
}

const getLanguageFn = function (){
  let lang = Cookies.get('language') || 'zh-CN';
  return lang
}

//请求拦截
const requestIntercept = function(config,noLoading){
  if(noLoading === undefined) loading = Loading.service(loadingOption);
      if (store.getters['user/accessToken']) {
        config.headers[tokenName] = store.getters['user/accessToken']
        config.headers[requestHeaderField] = store.getters['user/accessToken']
      }
      //这里会过滤所有为空、0、false的key，如果不需要请自行注释
      // if (config.data) config.data = Vue.prototype.$baseLodash.pickBy(config.data, Vue.prototype.$baseLodash.identity)
      // if (config.data && config.headers['Content-Type'] === 'application/x-www-form-urlencoded;charset=UTF-8')
      //   config.data = qs.stringify(config.data)
      // if (debounce.some((item) => config.url.includes(item))) loadingInstance = Vue.prototype.$baseLoading()
      return config
}

//响应成功拦截
const responseSuccIntercept = function(response, noLoading){
  if(noLoading === undefined) loading.close();
  if (loadingInstance) loadingInstance.close()

  const { data, config } = response
  const { code, msg } = data
  // 操作正常Code数组
  const codeVerificationArray = isArray(successCode) ? [...successCode] : [...[successCode]]
  // 是否操作正常
  if (codeVerificationArray.includes(code)) {
    return data
  } else {
    handleCode(code, msg)
    return Promise.reject(
      `shine-server请求异常拦截:${JSON.stringify({
        url: config.url,
        code,
        msg,
      })}` || 'Error'
    )
  }
}

//响应失败拦截
const responseErrorIntercept = function(error, noLoading){
  if(noLoading === undefined) loading.close();
  if (loadingInstance) loadingInstance.close()
  const { response, message } = error
  if (error.response && error.response.data) {
    const { status, data } = response
    handleCode(status, data.msg || message)
    return Promise.reject(error)
  } else {
    let { message } = error
    if (message === 'Network Error') {
      message = '后端接口连接异常'
    }
    if (message.includes('timeout')) {
      message = '后端接口请求超时'
    }
    if (message.includes('Request failed with status code')) {
      const code = message.substr(message.length - 3)
      message = `后端接口${code}异常`
    }
    Vue.prototype.$baseMessage(message || `后端接口未知异常`, 'error')
    return Promise.reject(error)
  }
}

//封装axios请求函数
/**
 * 相关配置参考：
 *
 {
   // `url` 是用于请求的服务器 URL
   url: "/user",

   // `method` 是创建请求时使用的方法
   method: "get", // 默认是 get

   // `baseURL` 将自动加在 `url` 前面，除非 `url` 是一个绝对 URL。
   // 它可以通过设置一个 `baseURL` 便于为 axios 实例的方法传递相对 URL
   baseURL: "https://some-domain.com/api/",

   // `transformRequest` 允许在向服务器发送前，修改请求数据
   // 只能用在 "PUT", "POST" 和 "PATCH" 这几个请求方法
   // 后面数组中的函数必须返回一个字符串，或 ArrayBuffer，或 Stream
   transformRequest: [function (data) {
     // 对 data 进行任意转换处理

     return data;
   }],

   // `transformResponse` 在传递给 then/catch 前，允许修改响应数据
   transformResponse: [function (data) {
     // 对 data 进行任意转换处理

     return data;
   }],

   // `headers` 是即将被发送的自定义请求头
   headers: {"X-Requested-With": "XMLHttpRequest"},

   // `params` 是即将与请求一起发送的 URL 参数
   // 必须是一个无格式对象(plain object)或 URLSearchParams 对象
   params: {
     ID: 12345
   },

   // `paramsSerializer` 是一个负责 `params` 序列化的函数
   // (e.g. https://www.npmjs.com/package/qs, http://api.jquery.com/jquery.param/)
   paramsSerializer: function(params) {
     return Qs.stringify(params, {arrayFormat: "brackets"})
   },

   // `data` 是作为请求主体被发送的数据
   // 只适用于这些请求方法 "PUT", "POST", 和 "PATCH"
   // 在没有设置 `transformRequest` 时，必须是以下类型之一：
   // - string, plain object, ArrayBuffer, ArrayBufferView, URLSearchParams
   // - 浏览器专属：FormData, File, Blob
   // - Node 专属： Stream
   data: {
     firstName: "Fred"
   },

   // `timeout` 指定请求超时的毫秒数(0 表示无超时时间)
   // 如果请求花费了超过 `timeout` 的时间，请求将被中断
   timeout: 1000,

   // `withCredentials` 表示跨域请求时是否需要使用凭证
   withCredentials: false, // 默认的

   // `adapter` 允许自定义处理请求，以使测试更轻松
   // 返回一个 promise 并应用一个有效的响应 (查阅 [response docs](#response-api)).
   adapter: function (config) {

   },

   // `auth` 表示应该使用 HTTP 基础验证，并提供凭据
   // 这将设置一个 `Authorization` 头，覆写掉现有的任意使用 `headers` 设置的自定义 `Authorization`头
   auth: {
     username: "janedoe",
     password: "s00pers3cret"
   },

   // `responseType` 表示服务器响应的数据类型，可以是 "arraybuffer", "blob", "document", "json", "text", "stream"
   responseType: "json", // 默认的

   // `xsrfCookieName` 是用作 xsrf token 的值的cookie的名称
   xsrfCookieName: "XSRF-TOKEN", // default

   // `xsrfHeaderName` 是承载 xsrf token 的值的 HTTP 头的名称
   xsrfHeaderName: "X-XSRF-TOKEN", // 默认的

   // `onUploadProgress` 允许为上传处理进度事件
   onUploadProgress: function (progressEvent) {
     // 对原生进度事件的处理
   },

   // `onDownloadProgress` 允许为下载处理进度事件
   onDownloadProgress: function (progressEvent) {
     // 对原生进度事件的处理
   },

   // `maxContentLength` 定义允许的响应内容的最大尺寸
   maxContentLength: 1500,

   // `validateStatus` 定义对于给定的HTTP 响应状态码是 resolve 或 reject  promise 。如果 `validateStatus` 返回 `true` (或者设置为 `null` 或 `undefined`)，promise 将被 resolve; 否则，promise 将被 rejecte
   validateStatus: function (status) {
     return status &gt;= 200 &amp;&amp; status &lt; 300; // 默认的
   },

   // `maxRedirects` 定义在 node.js 中 follow 的最大重定向数目
   // 如果设置为0，将不会 follow 任何重定向
   maxRedirects: 5, // 默认的

   // `httpAgent` 和 `httpsAgent` 分别在 node.js 中用于定义在执行 http 和 https 时使用的自定义代理。允许像这样配置选项：
   // `keepAlive` 默认没有启用
   httpAgent: new http.Agent({ keepAlive: true }),
   httpsAgent: new https.Agent({ keepAlive: true }),

   // "proxy" 定义代理服务器的主机名称和端口
   // `auth` 表示 HTTP 基础验证应当用于连接代理，并提供凭据
   // 这将会设置一个 `Proxy-Authorization` 头，覆写掉已有的通过使用 `header` 设置的自定义 `Proxy-Authorization` 头。
   proxy: {
     host: "127.0.0.1",
     port: 9000,
     auth: : {
       username: "mikeymike",
       password: "rapunz3l"
     }
   },

   // `cancelToken` 指定用于取消请求的 cancel token
   // （查看后面的 Cancellation 这节了解更多）
   cancelToken: new CancelToken(function (cancel) {
   })
 }
 */
// eslint-disable-next-line func-names
let errorMessageLayer = function (){
  Message({
    type:"error",
    message:i18n.messages[i18n.locale].utils.requestError,
    duration:1500
  });

}

//请求失败错误处理
// eslint-disable-next-line func-names
let requestErrorTodo = function (aaa){
  if(aaa.data.result == "1"){//失败
    if(aaa.data.hint_txt){
      Message({
        type:"error",
        message:aaa.data.hint_txt,
        duration:1500
      });
    }else{
      errorMessageLayer();
    }
   
  }else if(aaa.data.result == "2"){//超时
    // Message.error('请求超时，请稍后再试')
    Message({
      type:"error",
      message:i18n.messages[i18n.locale].utils.requestOverTime,
      duration:1500
    });
  }

  if(aaa.data.result == '0' && aaa.data.hint_txt){
     Message({
       type:"success",
       message: aaa.data.hint_txt,
       duration:1500
     });
  }
};



let loading = null;
let loadingOption = {
    // lock: true,
    text: 'Loading',
    // spinner: 'el-icon-loading',
    // background: 'rgba(0, 0, 0, 0.7)',
    // fullscreen:true
  };

  //根据数据和配置，动态设置请求头数据类型
  function getContentType(config){
    let type = 'application/json';
    if(config.data){
      let t = getDataType(config.data);
      if(t == 'formdata') type = 'multipart/form-data';
    }
    if(config.headers && config.headers['Content-Type']) type = config.headers['Content-Type'];
    return type
  }

  function getDataType(data) {
    return window.Object.prototype.toString.call(data).slice(8, -1).toLowerCase()
 }


/**
 * 请求地址：第三方地址
 * @param {Object} config
 * @param {*} noLoading 是否不显示加载圈
 */
export function requestApi(config,noLoading) {
  let instance = axios.create({
    baseURL: '/server_', // 通过config/index.js文件中proxyTable配置映射代理
    timeout: 15 * 1000,
    headers:{
      // 'Content-Type':'application/x-www-form-urlencoded',
      /**
       * application/x-www-form-urlencoded
       * 传统格式，例子如下
       * let param = new URLSearchParams()
        param.append('username', 'admin')
        param.append('pwd', 'admin')
        axios({
            method: 'post',
            url: '/api/lockServer/search',
            data: param
        })
       */
      // 'Content-Type': 'multipart/form-data',//表单上传formData格式数据
      // 'Content-Type': 'application/json',//json格式，默认
    },
    params:{//设置默认请求参数
      // userId:222
       language:getLanguageFn(),
    }
  })

  // axios的拦截器(类似python的中间件的request)
  instance.interceptors.request.use(aaa => {    
    if(noLoading === undefined) loading = Loading.service(loadingOption);    
    return aaa
  }, err => {
    console.log(err);
  })
  // 数据返回拦截
  instance.interceptors.response.use(aaa => {
    if(noLoading === undefined) loading.close();
    aaa.data = JSON.parse( JSON.stringify( aaa.data) );    
    if(config.noVerify === undefined)  requestErrorTodo(aaa);
    return aaa.data;
  }, err => {
    if(noLoading === undefined) loading.close();    
    errorMessageLayer();
  });

  // 直接返回
  return instance(config)
}

//请求本地下的文件
export async function requestLocal(config,noLoading) {
  let instance = axios.create({
    // baseURL: 'cgi-bin',
    baseURL: '/local',//项目外边的cgi-bin
    timeout: 15 * 1000,
    headers:{
      // 'Content-Type': contentType,
      'Content-Type': getContentType(config)
    },
    params:{//设置默认请求参数
      // author:"xhb",
      language:getLanguageFn(),
    }
  })

  // axios的拦截器(类似python的中间件的request)
  instance.interceptors.request.use(
    (config) => {
      return requestIntercept(config, noLoading);
    },
    (error) => {
      return Promise.reject(error)
    }
  )
  // 数据返回拦截
  instance.interceptors.response.use(
    
    (response) => {
      return responseSuccIntercept(response, noLoading)
    },
    (error) => {
      return responseErrorIntercept(error, noLoading)
    }
  );
  
  const lastRes = await instance(config)
  // 直接返回
  return lastRes
}


/**
 * 请求--模拟接口（主要接口）
 * ==========================================================================================
*/
export async function requestMock(config,noLoading) {
  let instance = axios.create({
    baseURL,
    timeout: 15 * 1000,
    headers:{

    },
    params:{//设置默认请求参数
      // author:"xhb",
      language:getLanguageFn(),
    }
  })

  // axios的拦截器(类似python的中间件的request)
  instance.interceptors.request.use(aaa => {    
     if(noLoading === undefined) loading = Loading.service(loadingOption);
    return aaa
  }, err => {
    console.log(err);
  })
  // 数据返回拦截
  instance.interceptors.response.use(aaa => {    
    if(noLoading === undefined) loading.close();
    aaa.data = JSON.parse( JSON.stringify( aaa.data) );    
    if(config.noVerify === undefined)  requestErrorTodo(aaa);
    return aaa.data;
    
  }, err => {
     if(noLoading === undefined) loading.close();
     errorMessageLayer();
  });
  
  const lastRes = await instance(config)
  // 直接返回
  return lastRes
}

// ========================================140 server=================================================

//请求140 server
export async function requestServer(config,noLoading) {
  let instance = axios.create({
    // baseURL: 'cgi-bin',
    baseURL: '/server_140',//项目外边的cgi-bin
    timeout: 15 * 1000,
    headers:{
      // 'Content-Type': contentType,
      'Content-Type': getContentType(config)
    },
    params:{//设置默认请求参数
      // author:"xhb",
      language:getLanguageFn(),
    }
  })

  // axios的拦截器(类似python的中间件的request)
  instance.interceptors.request.use(
    (config) => {
      return requestIntercept(config, noLoading);
    },
    (error) => {
      return Promise.reject(error)
    }
  )
  // 数据返回拦截
  instance.interceptors.response.use(
    
    (response) => {
      return responseSuccIntercept(response, noLoading)
    },
    (error) => {
      return responseErrorIntercept(error, noLoading)
    }
  );
  
  const lastRes = await instance(config)
  // 直接返回
  return lastRes
}

// ============================================140 server==================================================================================

// ========================================czm server=================================================

//请求140 server
export async function requestCZM(config,noLoading) {
  let instance = axios.create({
    // baseURL: 'cgi-bin',
    baseURL: '/czm',//项目外边的cgi-bin
    timeout: 15 * 1000,
    headers:{
      // 'Content-Type': contentType,
      'Content-Type': getContentType(config)
    },
    params:{//设置默认请求参数
      // author:"xhb",
      language:getLanguageFn(),
    }
  })

  // axios的拦截器(类似python的中间件的request)
  instance.interceptors.request.use(
    (config) => {
      return requestIntercept(config, noLoading);
    },
    (error) => {
      return Promise.reject(error)
    }
  )
  // 数据返回拦截
  instance.interceptors.response.use(
    
    (response) => {
      return responseSuccIntercept(response, noLoading)
    },
    (error) => {
      return responseErrorIntercept(error, noLoading)
    }
  );
  
  const lastRes = await instance(config)
  // 直接返回
  return lastRes
}

// ============================================czm server==================================================================================

//请求140 server
export async function requestCDN(config,noLoading) {
  noLoading = true;
  
  let baseURL = process.env.NODE_ENV === 'production' ? '/cdn' : '/test-cdn';
  let instance = axios.create({
    baseURL: cdnBaseUrl,
    // baseURL: '/test-cdn',
    timeout: 15 * 1000,
    headers:{
      // 'Content-Type': contentType,
      // 'Content-Type': getContentType(config)
    },
    params:{//设置默认请求参数
      // author:"xhb",
      // language:getLanguageFn(),
    }
  })

  // axios的拦截器(类似python的中间件的request)
  instance.interceptors.request.use(
    (config) => {
      return requestIntercept(config, noLoading);
    },
    (error) => {
      return Promise.reject(error)
    }
  )
  // 数据返回拦截
  instance.interceptors.response.use(
    
    (response) => {
      // return responseSuccIntercept(response, noLoading)
      return response
    },
    (error) => {
      return responseErrorIntercept(error, noLoading)
    }
  );
  
  const lastRes = await instance(config)
  // 直接返回
  return lastRes
}

//请求改项目内的
export async function requestSelf(config,noLoading) {
  let instance = axios.create({
    baseURL: '',
    // baseURL: '../cgi-bin',//项目外边的cgi-bin
    timeout: 15 * 1000,
    headers:{

    },
    params:{//设置默认请求参数
      // author:"xhb",
      language:getLanguageFn(),
    }
  })

  // axios的拦截器(类似python的中间件的request)
  instance.interceptors.request.use(aaa => {
    if(noLoading === undefined) loading = Loading.service(loadingOption);
    return aaa
  }, err => {
    console.log(err);
  })
  // 数据返回拦截
  instance.interceptors.response.use(aaa => {
    if(noLoading === undefined) loading.close();
    aaa.data = JSON.parse( JSON.stringify( aaa.data) );
    if(config.noVerify === undefined)  requestErrorTodo(aaa);
    return aaa.data;
  }, err => {
     if(noLoading === undefined) loading.close();
     errorMessageLayer();
  });

  const lastRes = await instance(config)
  // 直接返回
  return lastRes
}


