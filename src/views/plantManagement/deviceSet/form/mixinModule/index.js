//  import DeviceUtilsAndLib from "./utilsAndLib"

 
//  let DeviceUtilsAndLibFn = new DeviceUtilsAndLib()
//  let f = DeviceUtilsAndLibFn.getFileName();
//  let dtc = DeviceUtilsAndLibFn.getItemDtcByParam();
// //  localStorage.setItem('curr-device-dtc',dtc);
//  console.info(f,dtc,"f,dtc")

//  export default {f}


// const context = require.context('./dtcProtocol', false, /\.js$/);
// const dtcModule = {};
// context.keys().forEach( (key) => {
//   const dtcFileName = key.replace('./', '').replace('.js', '');
//   dtcModule[dtcFileName] = context(key).default;
// });


// export default dtcModule[f];


import {getDeviceInfoByType} from '@/api/device'
import commonState from '@/store/modules/common'

// console.info('common state',commonState.state().invAndStorageTypeList)

// src\store\modules\common.js
  /**
 * @param {Number} selfDeviceType 服务器代表设备机型dtc范围码 数值值
 * @param {String} deviceType 服务器代表设备大类 deviceType
 * 根据以上两个字段，确定文件名
 * */ 
  const dtcProtocolList = [
    {fileName:'5400-5499', min:5400, max:5499, modelRange:['MOD-XH', 'MID-XH'], selfDeviceType:6, deviceType:'tlx'},
    {fileName:'3600-3649', min:3600, max:3649, modelRange:['SPH4-10K'], selfDeviceType:1, deviceType:'mix'},
    {fileName:'3500-3599', min:3500, max:3599, modelRange:['MIX(SPH6000)'], selfDeviceType:0, deviceType:'mix'},
    {fileName:'3500-3599', min:3500, max:3599, modelRange:['MIX(SPH6000)'], selfDeviceType:2, deviceType:'mix', onlyDtc:3550,},//3550
    {fileName:'5000-5099', min:5000, max:5099, modelRange:['MAX', 'MID-X','MOD-X','MAC'], selfDeviceType:0, deviceType:'max'},
    {fileName:'5000-5099', min:5000, max:5099, modelRange:['MAX', 'MID-X','MOD-X','MAC'], selfDeviceType:1, deviceType:'max' , onlyDtc:5001,},//5001
    {fileName:'5000-5099', min:5000, max:5099, modelRange:['MAX', 'MID-X','MOD-X','MAC'], selfDeviceType:2, deviceType:'max', onlyDtc:5003,},//5003
    {fileName:'5500-5599', min:5500, max:5599, modelRange:['MAX 1500V', 'MAX-X'], selfDeviceType:4, deviceType:'max'},
    {fileName:'5500-5599', min:5500, max:5599, modelRange:['MAX 1500V', 'MAX-X'], selfDeviceType:3, deviceType:'max', onlyDtc:5500,},//5500
    {fileName:'5200-5299', min:5200, max:5299, modelRange:['MIC', 'MIN-X'], selfDeviceType:'', deviceType:'', },
    {fileName:'5100-5199', min:5100, max:5199, modelRange:['MIN-XH'], selfDeviceType:'', deviceType:'', },
    {fileName:'3700-3749', min:3700, max:3749, modelRange:['SPA(1-3K)','SPA 3-6K UP','SPA 4-10K UP'], selfDeviceType:'', deviceType:'', },
    {fileName:'5600-5603', min:5600, max:5603, modelRange:['WIT 100KTL3-H '], selfDeviceType:'', deviceType:'', },
    {fileName:'5604-5609', min:5604, max:5699, modelRange:['WIT 100KTL3-H '], selfDeviceType:'', deviceType:'', },
//   
];

window.dtcProtocolList = dtcProtocolList;


// 设备管理工具和dtc数据字典
class DeviceUtilsAndLib {
     constructor(deviceInfo){
      this.deviceInfo = null;
      this.currDtProtocol = null;
      this.dtcProtocolList= dtcProtocolList;

      if(deviceInfo){
        this.deviceInfo = deviceInfo
      }else{
        this.deviceInfo = this.currDeviceInfo()
        localStorage.setItem('curr-device-dtc',this.deviceInfo.dtc || this.getItemDtcByParam(this.deviceInfo));//默认最小一个
      }
  }

  getItemDtcByParam(param){
    param = param || this.deviceInfo;
    if(param.dtc) return param.dtc;
    if(JSON.stringify(param) == '{}') return 0;
    let currDtProtocol = dtcProtocolList.filter((item)=>{
      if(item.selfDeviceType == param.selfDeviceType && item.deviceType == param.deviceType) return item;
    });
    if(currDtProtocol[0]){
      let item = currDtProtocol[0];
      if(item.onlyDtc && typeof item.onlyDtc == 'number'){
        return item.onlyDtc
      }else if(!item.onlyDtc){
        return item.min
      }
    }
  }
  

  // 获取文件名
  getFileName(){     
    let FileName = 'no-data';//匹配不到dtc标识
    let currDtProtocolList = this.getCurrDtProtocolList();
    if(JSON.stringify(this.deviceInfo) == '{}') return FileName;

    if(currDtProtocolList.length){
      FileName = currDtProtocolList[0].fileName;  
      this.currDtProtocol = currDtProtocolList[0];
    }
    return FileName;
  }
  //获取当前协议项
  getCurrDtProtocol(){
    if(!this.currDtProtocol){
      let currDtProtocolList = this.getCurrDtProtocolList();
      // console.log(currDtProtocolList,".........")
      this.currDtProtocol = currDtProtocolList[0];
    }
    return this.currDtProtocol
  }
  getCurrDtProtocolList(){
    if(!this.deviceInfo) {      
      return window.prettyLog.error('当前设备信息获取失败');
    }
    // console.info(this.deviceInfo.selfDeviceType, this.deviceInfo.deviceType,"this.deviceInfo.selfDeviceType, this.deviceInfo.deviceType",this.deviceInfo)
    let currDtProtocol = dtcProtocolList.filter((item)=>{
        if(this.deviceInfo.dtc){
          if(this.deviceInfo.dtc <= item.max && this.deviceInfo.dtc >= item.min) return item;
        }else{
          if(item.selfDeviceType == this.deviceInfo.selfDeviceType && item.deviceType == this.deviceInfo.deviceType) return item;
        }
       
    });
    return currDtProtocol
  }

  // 获取当前dtc范围
  getDtcRange(){
    let item = this.getCurrDtProtocol();
    console.info('item',item);
    if(item.onlyDtc && typeof item.onlyDtc == 'number'){
      return {min:item.onlyDtc,max:item.onlyDtc,}
    }else if(!item.onlyDtc){
      return {min:item.min,max:item.max,}
    }
  }  
   currDeviceInfo(){    
    let currDeviceInfo = localStorage.getItem('curr-device-info');
    if(currDeviceInfo){
      return JSON.parse(currDeviceInfo);
    }else{
      let deviceDetailsParam = localStorage.getItem('device-details-param');
      if(deviceDetailsParam) deviceDetailsParam = JSON.parse(deviceDetailsParam);
      let {deviceTypeName} = deviceDetailsParam;

      let hasDtcDeviceTypeName = commonState.state().invAndStorageTypeList;
      if(!hasDtcDeviceTypeName.includes(deviceTypeName)) {
        return {};
      };      

      let res;

      res = getDeviceInfoByType(deviceTypeName,{deviceSn: deviceDetailsParam.mainId});
      // this.deviceInfo = res.data;
      //存储设备要设置的信息
      localStorage.setItem('curr-device-info',JSON.stringify(res.data));
      return res.data
    }
  } 

}



  export default DeviceUtilsAndLib
