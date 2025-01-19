 /**
     * 所有设备状态管理函数
     * */
 function xhbDevicesStatusManger(){
    //定义部分状态赋予特殊颜色值
    this.statusAndColorMap = [
        {text:`等待`, color:"#188df0"},//等待
        {text:`在线`, color:"#0ec439"},//在线
        {text:`运行状态`, color:"#0ec439"},//运行状态
        {text:`正常`, color:"#0ec439"},//正常
        {text:`离线`, color:"#c1c5cc"},//离线
        {text:`故障`, color:"#fb8452"},//故障
        {text:`待机`, color:"#188df0"},//待机
        {text:`升级中`, color:"#0bd1bc"},//升级中
        {text:`正在升级`, color:"#0bd1bc"},//正在升级
        {text:`离网`, color:"#c9c9c9"},//离网
        {text:`自检`, color:"#2217c7"},//自检
        {text:`充电`, color:"#e5d455"},//充电
        {text:`放电`, color:"#d6b416"},//放电
    ];

    //定义设备类型对应状态函数
    this.statusFnList = {
        'inv':{
              method:this.getTlxhStatus,//逆变器
        },
        'storage':{
              method:this.getStorageStatus,//储能机
        },
        'mix':{
            method:this.getMixStatus,//混储一体机[mix]
        },
        'pcs':{
            method:this.getPcsStatus,//混储一体机[pcs]
        },
        'hps':{
            method:this.getHpsStatus,//【混储一体机】（Hps）
        },
        'spa':{
            method:this.getSpaStatus,//SPA
        },
        'wit':{
            method:this.getWitStatus,//wit
        },
        'meter':{
            method:this.getMeterStatus,//电表
        },
        'env':{
            method:this.getEnvStatus,//环境检测仪
        },
        'datalog':{
            method:this.getDatalogStatus,//采集器
        },
        'bat':{
            method:this.getBatStatus,//储能电池
        },
        'pid':{
            method:this.getPidStatus,//PID
        },
        'bxs':{
            method:this.getBXSStatus,//【BXS】便携式电源
        },
        'sph':{
            method:this.getSphStatus,//【SPH】微网户用储能
        },
        'GroBoost':{
            method:this.getGroboostStatus,//GroBoost
        },
    };
}

/**
 * 实例化函数开始，根据传递类型调用对应读取函数,最终获取对应设备类型的状态和颜色
 * @param {Object} config 配置参数
 * @param {String} config.type 设备类型
 * @param {String} config.status 设备状态
 * @param {String} config.ptoStatus 逆变器才有的字段
 * @param {String} config.selfDeviceType 逆变器才有的字段
 * ....status,ptoStatus,selfDeviceType
 * */
xhbDevicesStatusManger.prototype.getStatusItemByConfig = function (config){
    var deviceMethod = this.statusFnList[config.type];
    let txt = '';
    if(config.type == "inv"){//逆变器需要传递多参数
        let {status,ptoStatus,selfDeviceType} = config;
        txt = deviceMethod['method'](status,ptoStatus,selfDeviceType)
    }else{
        txt = deviceMethod['method'](config.status)
    }
    return this.getColorByText(txt);
}

//根据状态码获取对应设备类型对应的字段后，根据字段包含一致性，读取对应颜色值，最终输出字段和颜色
xhbDevicesStatusManger.prototype.getColorByText = function(text){
    let list = this.statusAndColorMap.filter((item)=>{
       if(item.text == text) return item;
    });

    if(list.length){
        list[0].text = text;
        return list[0];
    }else{
        return {
            color:"#000",
            text:text
        }
    }
}
/**逆变器【普通逆变器，MAX，MIN，锦浪逆变器】
 * 读取逆变器类型的设备状态字段(包含设备类型普通逆变器，MAX，MIN，锦浪逆变器)
 * @param {String} status
 * @param {String} ptoStatus
 * @param {String} selfDeviceType
 * */
xhbDevicesStatusManger.prototype.getTlxhStatus = function(status,ptoStatus,selfDeviceType){
    if(status=='0'){
        if(selfDeviceType=='2'){
            if(ptoStatus=='1'){
                return `待机(手动关机)`;//待机(手动关机)
            }else if(ptoStatus=='2'){
                return `待机（PTO)`;//待机（PTO)
            }else{
                return `待机`;//待机
            }
        }else{
            return `等待`;//等待
        }
    }else if(status=='3'){
        return `故障`;//故障
    }else if(status=='4'){
        return `升级中`;//升级中
    }else if(status=='1'){
        return `在线`;//在线
    }else if(status=='2'){
        return `离网`;//离网
    }else if(status>=5 && status<=8){
        return `自检`;//自检
    }else{
        return '离线';//离线
    }
}

/**【储能机】
 * 读取储能机设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getStorageStatus = function(status){
    if(status==-1) return '离线';
    else if(status==0) return `等待`;
    else if(status==1) return `充电`;//充电
    else if(status==2) return `放电`;//放电
    else if(status==3) return `故障`;
    else if(status==4) return 'Flash';
    else if(status==5) return 'PV charge';
    else if(status==6) return 'AC charge';
    else if(status==7) return 'Combine charge';
    else if(status==8) return 'Combine charge and Bypass';
    else if(status==9) return 'PV charge and Bypass';
    else if(status==10) return 'AC charge and Bypass';
    else if(status==11) return 'Bypass';
    else if(status==12) return 'PV charge and Discharge';
    else return 'Unknown';
}

/**【混储一体机】（MIX）
 * 读取混储一体机设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getMixStatus = function(status){
    if(status=='1') return `自检`;
    else if(status=='0') return `等待`;
    else if(status=='3') return `故障`;
    else if(status=='4') return `升级中`;
    else if(status=='5' || status=='6' || status=='7' || status=='8'|| status=='9') return `在线`;
    else return '离线';
}

/**【混储一体机】（PCS）
 * 读取混储一体机设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getPcsStatus = function(status){
    if(status=='1') return `自检`;
    else if(status=='0') return `等待`;
    else if(status=='3') return `故障`;
    else if(status=='4') return `升级中`;
    else if(status=='5' || status=='6' || status=='7' || status=='8') return `在线`;
    else return '离线';
}

/**【混储一体机】（Hps）
 * 读取混储一体机备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getHpsStatus = function(status){
    if (status == '1') return `在线`;
    else if (status == '0') return `等待`;
    else if (status == '3') return `故障`;
    else return '离线';
}

/**【SPA】
 * 读取SPA设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getSpaStatus = function(status){
    if(status=='1') return `自检`;
    else if(status=='0') return `等待`;
    else if(status=='3') return `故障`;
    else if(status=='4') return `升级中`;
    else if(status=='5' || status=='6' || status=='7' || status=='8') return `在线`;
    else return '离线';
}

/**【WIT】
 * 读取WIT设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getWitStatus = function(status,text){
    if(status=='1') return `运行状态`;
    else if(status=='0') return `等待`;
    else if(status=='2') return `离网`;
    else if(status=='3') return `故障`;
    else if(status=='4') return `正在升级`;
    else return '离线';
}

/**【电表】
 * 读取电表设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getMeterStatus = function(status){
    if(status=='-1') return '离线';
    else return `在线`;
}

/**【环境检测仪】
 * 读取环境检测仪设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getEnvStatus = function(status){
    if(status=='-1') return '离线';
    else return `在线`;
}

/**【采集器】
 * 读取采集器设备类型状态字段
 * @param {String} lost
 * */
xhbDevicesStatusManger.prototype.getDatalogStatus = function(lost){
    if(lost=='0') return `在线`;
    else return '离线';
}

/**【储能电池】
 * 读取储能电池设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getBatStatus = function(status){
    // unknown -1未知 0 待机 1正常运行 2故障 3升级
    if(status=='-1') return `未知`;
    else if(status=='0'){
        return `待机`;
    }else if(status=='1'){
        return `正常`
    }else if(status=='2'){
        return `故障`
    }else if(status=='3'){
        return `升级中`
    }
}

/**【PID】
 * 读取PID设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getPidStatus = function(status){
    var statusColor = "";
    if(status == "-1"){
        statusColor = '离线';/*离线*/
    }else if(status == "0"){
        statusColor = `等待`;/*等待*/
    }else if(status == "1"){
        statusColor = `正常`;/*正常*/
    }else if(status == 2){
        statusColor = `离网`;/*离网*/
    }else if(status == 3){
        statusColor = `故障`;/*故障*/
    }else if(status == 4){
        statusColor = `调试`;/*调试*/
    }
    return statusColor;
}

/**【BXS】便携式电源
 * 读取【BXS】便携式电源设备类型状态字段
 * @param {String} sta
 * */
xhbDevicesStatusManger.prototype.getBXSStatus = function(sta){
    if(sta=='0'){
        return '离线';
    }else if(sta=='1'){
        return `在线`;
    }
}

/**【SPH】微网户用储能
 * 读取【SPH】微网户用储能设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getSphStatus = function(status){
    if(status=='1') return `自检`;
    else if(status=='0') return `等待`;
    else if(status=='3') return `故障`;
    else if(status=='4') return `升级中`;
    else if(status=='5' || status=='6' || status=='7' || status=='8'|| status=='9') return `在线`;
    else return '离线';
}

/**【GroBoost】
 * 读取【GroBoost】设备类型状态字段
 * @param {String} status
 * */
xhbDevicesStatusManger.prototype.getGroboostStatus = function(status){
    let statusColor = '';
    if(status == '-1'){
        statusColor = '离线';/*离线*/
    }else if(status == 0){
        statusColor = `等待`;/*等待*/
    }else if(status == 1){
        statusColor = `正常`;/*正常*/
    }else if(status == 2){
        statusColor = `离网`;/*离网*/
    }else if(status == 3){
        statusColor = `故障`;/*故障*/
    }else if(status == 4){
        statusColor = `调试`;/*调试*/
    }
    return statusColor;
}


//实例化状态管理器
export const xhbDevicesStatusMangerFn = new xhbDevicesStatusManger();
