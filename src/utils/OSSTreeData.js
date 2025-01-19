// 树结构图关系，电站-采集器-逆变器/SPA/SPH/WIT/电表/SYN/热水器/充电桩-电池-BM/EM；
/**
 * 2，采集器[DatalogDetails]；3，设备（逆变器[InverterDetails]、储能机[InverterDetails]，电表[MeterDetails]，环境监测仪[EnvDetails]，充电桩[ChargingPileDetails]，GroBoost[GroboostDetails]等等）；4、电池[BatteryDetails]；5，BM/BE 电池模块[BMDetails]
 * 页面类型参数 detailsPageRouterName；比如采集器跳转详情页，有detailsPageRouterName字段，且有值,DatalogDetails (对应路由名称)
 * */ 
const OSSTreeData = [
    {
    parentId:0,
    id: 1,
    value:1,
    name: '深圳博浩远科技有限公司',//显示名称（可自定义） 
    nodeType:1,//节点类别【1，电站；2，采集器[DatalogDetails]；3，设备（逆变器[InverterDetails]、储能机[InverterDetails]，电表[MeterDetails]，环境监测仪[EnvDetails]，充电桩[ChargingPileDetails]，GroBoost[GroboostDetails]等等）；4、电池[BatteryDetails]；5，BM/BE 电池模块[BMDetails]    
    children: [
        {
        parentId:1,
        id: 4,
        value: 4,
        name: 'datalog-s132456(datalog)',        
        nodeType:2,// 
        //detailsPageRouterPath:"datalogDetails", 
        //detailsPageRouterName:"DatalogDetails",  
        status:1,     //(1,在线；2，故障；-1，离线)
        children: [
                {
                    parentId:4,
                    id: 19,
                    value: 19,
                    name: 'inverter-ssd11245',
                    nodeType:3, 
                    //detailsPageRouterPath:"inverterDetails", 
                    //detailsPageRouterName:"InverterDetails",  
                    deviceType:'',
                    type:'inv',
                    status:-1, 
                    children:[
                        {
                            parentId:19,
                            id: 191,
                            value: 191,
                            name: 'ssd11245-battery',
                            nodeType:4, 
                            //detailsPageRouterPath:"batteryDetails", 
                            //detailsPageRouterName:"BatteryDetails",  
                            children:[
                                {
                                    parentId:191,
                                    id: 1911,
                                    value: 1911,
                                    name: 'ssd11245-battery-BM-1',
                                    nodeType:5, 
                                    //detailsPageRouterPath:"BMDetails", 
                                    //detailsPageRouterName:"BMDetails",  
                                },
                            ]
                        },
                        {
                            parentId:19,
                            id: 192,
                            value: 192,
                            name: 'ssd11245-battery-1231',
                            nodeType:4, 
                            //detailsPageRouterPath:"batteryDetails", 
                            //detailsPageRouterName:"BatteryDetails",  
                        }
                    ]
                }, 
                {
                    parentId:4,
                    id: 9,
                    value: 9,
                    name: 'inverter-adad1245112',
                    nodeType:3, 
                    type:'inv',
                    //detailsPageRouterPath:"inverterDetails",  
                    //detailsPageRouterName:"InverterDetails",  
                    status:2,              
                }, 
                {
                    parentId:4,
                    id: 10,
                    value: 10,
                    name: 'chargingPile--adad1245112',
                    nodeType:3, 
                    //detailsPageRouterPath:"chargingPileDetails",  
                    //detailsPageRouterName:"ChargingPileDetails",  
                    status:1,   
                    type:'chargingPile',           
                }, 
                {
                    parentId:4,
                    id: 11,
                    value: 11,
                    name: 'env--adad1245112',
                    nodeType:3, 
                    //detailsPageRouterPath:"envDetails",  
                    //detailsPageRouterName:"EnvDetails",  
                    status:1,   
                    type:'env',                
                }, 
                {
                    parentId:4,
                    id: 12,
                    value: 12,
                    name: 'Groboost--adad1245112',
                    nodeType:3, 
                    //detailsPageRouterPath:"GroboostDetails",  
                    //detailsPageRouterName:"GroboostDetails",  
                    status:1,   
                    type:'gro_boost',              
                }, 
                {
                    parentId:4,
                    id: 13,
                    value: 13,
                    name: 'meter--adad1245112',
                    nodeType:3, 
                    //detailsPageRouterPath:"meterDetails",  
                    //detailsPageRouterName:"MeterDetails",  
                    status:1,  
                    type:'ammeter',             
                }, 
            ]
        },
        
    ]
    }, 
];



export default OSSTreeData


