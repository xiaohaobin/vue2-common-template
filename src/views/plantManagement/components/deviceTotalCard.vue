<template>
  <div>
      <!-- 统计卡片sss -->
      <el-row  :key="cardListBoxKey"  class="pl-15 pr-15 mt-10 mb-10" :gutter="14" v-if="isCard">
        <el-col :xs="24" :sm="8" :md="8" :lg="8" v-for="(item,index) in cardList" :key="index" >
          <div class="w-100 pt-10 pb-10 " style="box-sizing: border-box;" :class="index === 0 ? '' : 'pl-10' ">
            <div class=" card-list-item " >            
              <div class="flex-flex-start card-list-item-head">
                <img :src="item.img" :alt="item.label" >
                <div class="card-list-item-head-text-box"><b class="fs-16 ml-15">{{ item.label }}</b></div>
              </div>

              <div class="w-100 card-list-item-content pl-10 pr-10">
                <div class="flex-space-around w-100 fs-16 ">
                  <div v-for="(v,i) in item.children" :key="i">
                    <p class="pl-10 pr-10 text-c mt-10 mb-10">
                      <b  class="fs-30">
                        <count-to :startVal="0" :endVal="item.children[i].value"  :decimals="0"></count-to>
                      </b>
                    </p>
                    <p class="pl-10 pr-10 text-c  mb-10" >
                      <span :style="{color: v.color}" class="card-list-item-head-static-dot" v-if="v.status !== undefined">{{ '\u25CF' }}</span>
                      <span class="card-list-item-head-static-label fs-18" v-if="v.status === undefined || (v.status !== undefined && v.color)">{{ v.label }}</span>
                    </p>
                  </div>
                </div>
              </div>
              
            </div>
          </div>
            
            
        </el-col>
    </el-row>

    <div v-else-if="!isCard && totalMap[deviceBigType]" class="flex-flex-start">
      <div class="ml-15 fs-14">
        <b :style="{color: getColorByStatusCode(1)}">{{ $t('normal_status') }}</b>：<span>{{ totalMap[deviceBigType]['online'] }}</span>
      </div>
      <div class="ml-15" v-show="!['datalog', 'ammeter', 'env'].includes(deviceBigType)">
        <b :style="{color: getColorByStatusCode(3)}">{{ $t('warning_status') }}</b>：<span>{{ totalMap[deviceBigType]['fault'] }}</span>
      </div>
      <div class="ml-15">
        <b :style="{color: getColorByStatusCode(-1)}">{{ $t('offline_n_ser') }}</b>：<span>{{ totalMap[deviceBigType]['offline'] }}</span>
      </div>
    </div>
  </div>
</template>

<script>
  import CountTo from 'vue-count-to'
  import {getStatusTotal} from '@/api/device'
  import { deviceAndPlantMixins  } from '@/views/plantManagement/minxins/device-and-plant-mixins'

  export default {
    // name:"",
    mixins:[deviceAndPlantMixins],
    data(){
      return{
        cardList:[
          {label:this.$t('device_collector'),img:require('@/assets/device_list/datalog2.png'), className:"base-background-color-1",children:[
            {label: this.$t('total'),value:0, },{label: this.$t('normal_status'),value:0, status:1},{label: this.$t('offline_n_ser'),value:0, status:-1},
          ],filedName:'datalog',},
          {label:this.$t('inverter_n_ser'),img:require('@/assets/device_list/inverter2.png'),className:"base-background-color-2", children:[
            {label: this.$t('total'),value:0},{label: this.$t('normal_status'),value:0,status:1},{label: this.$t('offline_n_ser'),value:0,status:-1},{label: this.$t('warning_status'),value:0 ,status:3},
          ],filedName:'device',},
          {label:this.$t('battery_n_ser'), img:require('@/assets/device_list/battery2.png'),className:"base-background-color-3",children:[
            {label: this.$t('total'),value:0},{label: this.$t('normal_status'),value:0 ,status:1},{label: this.$t('offline_n_ser'),value:0 ,status:-1},{label: this.$t('warning_status'),value:0 ,status:3},
          ],filedName:'bdcbat',},

          // {label:"纯逆变器",img:require('@/assets/device_list/inverter2.png'), className:"base-background-color-1",children:[
          //   {label: this.$t('total'),value:0, },{label: this.$t('normal_status'),value:0, status:1},{label: this.$t('offline_n_ser'),value:0, status:-1},
          // ],filedName:'inverter',},
          // {label:'电表',img:require('@/assets/device_list/inverter2.png'),className:"base-background-color-2", children:[
          //   {label: this.$t('total'),value:0},{label: this.$t('normal_status'),value:0,status:1},{label: this.$t('offline_n_ser'),value:0,status:-1},{label: this.$t('warning_status'),value:0 ,status:3},
          // ],filedName:'ammeter',},
          // {label:"储能机", img:require('@/assets/device_list/inverter2.png'),className:"base-background-color-3",children:[
          //   {label: this.$t('total'),value:0},{label: this.$t('normal_status'),value:0 ,status:1},{label: this.$t('offline_n_ser'),value:0 ,status:-1},{label: this.$t('warning_status'),value:0 ,status:3},
          // ],filedName:'storage',},
        ],
        cardListBoxKey:+new Date(),
        totalMap:{
          // device:{total: 3, online: 1, offline: 2, fault: 0},
          // ammeter:{total: 3, online: 1, offline: 2, fault: 0},
          // inverter:{total: 2, online: 0, offline: 2, fault: 0},
          // storage:{total: 2, online: 0, offline: 2, fault: 0},
          // bdcbat:{total: 2, online: 0, offline: 2, fault: 0},
          // datalog:{total: 2, online: 0, offline: 2, fault: 0},
        }
      }
    },
    components:{CountTo},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{
      isCard:{
        type:Boolean,
        default:true
      },
      deviceBigType:{
        type:[String,Number],
        default:''
      }
    }, 
    // computed:{},   
    watch:{
      // deviceBigType(n,o){
      //   this.$nextTick(()=>{         
      //     this.getStatusTotal();
      //   })
      // }
    },
    created(){
      //处理设备状态字段
      this.deviceStatusTodo();
       this.getStatusTotal();
    },
    mounted(){},
    methods:{
      async getStatusTotal(){
        let res = await getStatusTotal({});
        if(res.code === 200){
          this.totalMap = this.resetTotalMap(res.data);
          if(!this.isCard) return;
          this.cardList.forEach((item)=>{
            for(let key in res.data){
              if(key == item.filedName){
                if(item.children[0]) item.children[0].value = res.data[key]['total'];
                if(item.children[1]) item.children[1].value = res.data[key]['online'];
                if(item.children[2]) item.children[2].value = res.data[key]['offline'];
                if(item.children[3]) item.children[3].value = res.data[key]['fault'];
              }
            }
          });
          this.$nextTick(()=>{
            this.cardListBoxKey = +new Date() + '_cardListBoxKey';
          })
        }
        
      },
      //重新设置totalMap
      resetTotalMap(data){
        let obj = {};
        this.deviceTypeTabList.forEach((item)=>{
         if(data[item.totalMapKey] || data[item.type]){
          obj[item.type] = data[item.totalMapKey] || data[item.type]
         }
        });
        return obj
      },
      //处理设备状态字段
      deviceStatusTodo(){
        if(!this.isCard) return;
        this.cardList.forEach((item)=>{
          item.children.forEach((child)=>{
            if(child.status !== undefined){
              let queryItem = this.$store.getters['common/getItemByDeviceStatusListAndStatus'](child.status);
              // child = {...child, ...queryItem}
              child.color = queryItem.color;
              child.langKey = queryItem.langKey;
            }
          })
        });
      },
      // 根据状态码（1，正常；-1，离线；3，故障）返回定义好的颜色
      getColorByStatusCode(status){
        let queryItem = this.$store.getters['common/getItemByDeviceStatusListAndStatus'](status);
        return queryItem.color;
      },

    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
.card-list-item{
  border-radius:8px;
  // .card-list-item-img{
  //   width: 72px;
  //   height: 72px;
  // }
  border: 1px solid $Gray-4;
  height: auto;
  box-sizing: border-box;
  .card-list-item-head{
    padding: 10px;
    padding-bottom: 0;
    .card-list-item-head-text-box{
      line-height: 54px;
    }
    img{
      width:48px;
      height: 48px;
    }
  }
  .card-list-item-content{
    box-sizing: border-box;
    &>div{
      box-sizing: border-box;
      background-color: $--color-primary-light-9_7;
      border-radius: 8px;
      margin-top: 2px;
      margin-bottom: 10px;
    }
  }
  .card-list-item-head-static-label{
    color: $Gray-11;
    display: inline-block;
  }
  .card-list-item-head-static-sign{
    display: inline-block;
    width: 3px;
    padding-left: 0;
    height: 15px;
    vertical-align: middle;
    padding-right: 3px;
    margin-bottom: 4px;
  }
  .card-list-item-head-static-dot{
    display: inline-block;
    font-size: 8px;
    margin-right: 10px;
  }
}
</style>