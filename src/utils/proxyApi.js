// import Cookies from 'js-cookie'
import {
    requestLocal, requestSelf, requestServer,requestApi, requestMock
  } from '@/utils/proxyRequest';
 

  
  
//   const isDev = window.OSSFormDesigner === 'development';//开发环境
//   // const Resquest = isDev ? requestLocal : request3;//使用服务器代理请求方式模拟数据
//   const Resquest = isDev ? requestMock : request3;//使用Mockjs方式模拟数据


  
  /**
   * 柯里化 axios請求成功返回輸出請求數據================================================================================================================================
   * 需要依賴Axios
   */
  /**
   * 柯里化函数
   * @param {function} fn 需要要执行的函数
   * @param {boolean} isLoading 页面导航栏是否展示loading条
   * @returns function
   */
  let promisify = function promisify(fn) {
      let isLoading = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    
      return async function () {
        let obj = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
        const resFn = await fn(obj)
        return resFn
      };
    };
    
    
    
    // const PA_Request = promisify(requestLocal, true);
    const PA_Request = promisify(requestServer, true);
    // const PA_Request = promisify2(requestLocal, true);
    export const ProxyRequest = async (url, data, options = {}) => {  
        const defaultOptions = {
          // 请求方法, 默认get
          method: "GET",
          // 是否显示loading
          isShowLoading: true,
          // 接口报错是否展示toast
          isShowToast: true,
        };
        const _options = { ...defaultOptions, ...options};
        
        const params = {
          url,
          data,
          method: _options.type,
          noVerify : _options.noVerify,
        };
        //noVerify 参数存在的情况，无需校验后端返回数据格式
        try{
            const res = await PA_Request(params);
          //   console.log('request:', res, params);
            
            // if (res.result !== 0 && _options.noVerify === undefined) {
            //   console.warn(`运行时错误提示,接口为${url}`);
            //   // eslint-disable-next-line no-throw-literal
            //   throw {
            //     status: -1,
            //     msg: `系统错误${res.msg}，请稍后再试～`,//打印的是後臺的msg字段
            //   };
            // }
  
            if (res.code !== 200 && _options.noVerify === undefined) {
              console.warn(`运行时错误提示,接口为${url}`);
              // eslint-disable-next-line no-throw-literal
              throw {
                status: -1,
                msg: `系统错误${res.msg}，请稍后再试～`,//打印的是後臺的msg字段
              };
            }
            
            return Promise.resolve(res);
        }catch(e){
            //TODO handle the exception
            console.warn('request请求后报错', e);
            
            // eslint-disable-next-line prefer-promise-reject-errors
            return Promise.reject({
              msg: `调用接口失败,接口为${url}, ${JSON.stringify(e)}`,
              error:e,
            });
        // eslint-disable-next-line no-empty
        }finally {
       
        }
    }
    //=======================================================================================================================================================================
    // const hostName = 'http://20.60.5.235:54467/json/form-generator/';
    // const response = await axios.get(hostName + '/regular/allList', { 
    //   params:{ page: 1, limit: 20 },
    //   headers: {'X-Custom-Header': 'mmp'}, 
    // });
    // console.log(response,"..................")
  
  
 
  
    