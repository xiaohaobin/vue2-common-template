// 设备DTC 相关数据字典

/**
 * 三相机【对应bigType=3】、
 * 单相机【对应bigType=1】
 * 三相、单相隶属于大类,
 * 
 * 大类》机型》DTC范围【值为数组，分别为最小值和最大值】
 * 不同机型对应不通过机型码 deviceModel=》deviceModelType
 * 
 * */ 
const dtcMapList = [
    {bigType:3, deviceModel:'SPH4~10K TL3 BH-UP', dtcRange:[3600, 3649], deviceModelType:1,},
    {bigType:3, deviceModel:'SPA4~10K TL3 BH-UP', dtcRange:[3725, 3725] ,deviceModelType:2,},
    {bigType:1, deviceModel:'SPH3~6K TL BL-UP', dtcRange:[3502, 3502],deviceModelType:3,},
    {bigType:1, deviceModel:'SPA3K TL BL-UP', dtcRange:[3735,3735],deviceModelType:4,},
    {bigType:1, deviceModel:'SPH 3-6K TL-HU', dtcRange:[3503, 3503],deviceModelType:5,},
    {bigType:1, deviceModel:'SPA 3-6K TL-AU', dtcRange:[3715,3715],deviceModelType:6,},
    {bigType:1, deviceModel:'SPH 3000-6000TL-HUB', dtcRange:[3504, 3504],deviceModelType:7,},
    {bigType:1, deviceModel:'SPA 3-6K TL-AUB', dtcRange:[3516,3516],deviceModelType:8,},
];

class DeviceDtcLib {
    /**
     * @param {Object} deviceInfo 设备信息，包含dtc，sn等信息
     * 
    */
    constructor(deviceInfo){
        this.deviceInfo = deviceInfo
    }

    /**
     * 获取当前设备所属大类
     * @return {any} 返回大类代码或者{}
    */
    getDeviceInfoByDtc(dtc){
        let list = dtcMapList.filter((item)=>{
            if( this.isOnArrayRange(dtc || this.deviceInfo.dtc, item.dtcRange) ) return item;            
        })
        return list.length ? list[0] : {};
    }

    // 判断数字是否在数组范围内
    isOnArrayRange(num,array){
        if(array.length === 2){
            return (num >= array[0] && num <= array[1]);
        }else{
            return false;
        }

    }
}

export default DeviceDtcLib