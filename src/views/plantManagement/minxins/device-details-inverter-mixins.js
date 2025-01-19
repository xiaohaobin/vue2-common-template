

// 设备详情》逆变器》混入

import { getDeviceInfoByType} from '@/api/device'
import i18n from '@/i18n'

export const deviceDetailsInverterMixins = {
    data() {
      return {
        parentParam:{}
      };
    },
    computed:{

    },
    created() {
      
    },
    mounted() {},
    methods:{
       //根据不同设备类型调用不同接口
       async getDataByDeviceTypeName(parentParam){
        let currDeviceInfo = localStorage.getItem('curr-device-info');
        if(currDeviceInfo){
          currDeviceInfo = JSON.parse(currDeviceInfo);
          if(currDeviceInfo.deviceSn == parentParam.mainId){
            return {
              code:200,
              msg: i18n.t('mgqZokZs_IcgvghhJ_fuucq'),//'操作成功',
              data:currDeviceInfo
            }
          }
          return await getDeviceInfoByType(parentParam)
        }
        return await getDeviceInfoByType(parentParam)
       
      },
      async getDeviceInfoByType(parentParam){
        let {deviceTypeName} = parentParam;
        let res;
        res = await getDeviceInfoByType(deviceTypeName,{deviceSn: parentParam.mainId});
        //存储设备要设置的信息
        localStorage.setItem('curr-device-info',JSON.stringify(res.data));
        
        return res
      },
      async getDetailsData(fn){
        try {
          let p = localStorage.getItem('device-details-param');
          if(p) {
            this.parentParam = JSON.parse(p);
            let res = await this.getDataByDeviceTypeName(this.parentParam);
            fn && fn(res);
          }
        } catch (error) {
          console.error('getDetailsData 执行错',error)
        }
      },
      //设置存储DTC
      async toSetDtcStorage(data){
        let hasDtcDeviceTypeName = this.$store.getters['common/getInvAndStorageTypeList'];
        if(!hasDtcDeviceTypeName.includes(data.deviceTypeName)) return;
        let deviceInfo = await getDeviceInfoByType(data.deviceTypeName,{deviceSn: data.mainId});
        localStorage.setItem('curr-device-info',JSON.stringify(deviceInfo.data));
        this.$baseEventBus.$emit('updateDtc')
      },
    },
    destroyed(){
     
    },
}