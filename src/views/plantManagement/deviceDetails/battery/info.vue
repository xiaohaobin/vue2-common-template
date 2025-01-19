<template>
  <div class="base-box-style border base-box-style-max-height">
      <el-row :gutter="20" class="base-box-style-box">
          <el-col :span="7">
              <common-base></common-base>
          </el-col>

          <el-col :span="17" class="pd-20 has-left-border">
            <div class="fs-16 ml-10">{{$t('realtime_data')}}</div>
            <!-- 统计数据sss -->
            <div class="ml-10 mr-10">
              <ul class="w-100 statistics-ul flex-wrap">
                  <li class="statistics-ul-item flex-flex-start" v-for="(item,index) in statisticsList" :key="index">
                      <div>
                        <p>
                          <b class="fs-22 mr-5">
                            <count-to :startVal="0" :endVal="item.value" v-if="(typeof item.value == 'number')" :decimals="2"></count-to>
                            <span v-else>{{ $baseUnit.nullToEmpty(item.value) }}</span>
                          </b>   
                          <span v-if="item.unit">{{ item.unit }}</span>                      
                        </p>
                        <p><span>{{ item.label }}</span></p>
                      </div>    
                      <el-divider direction="vertical" :content-position="'center'" v-if="index < statisticsList.length-1" class="statistics-ul-item-line"></el-divider>                                   
                  </li>

              </ul>
            </div>
            <!-- 统计数据eee -->

            <!-- <div class="ml-10 mr-10 mb-20 mt-20">
              <el-table
                :data="tableData"
                stripe
                border
                :header-cell-style="tableStyleConfig['header-cell-style']"
                :cell-style="tableStyleConfig['cell-style']"
                style="width: 100%">                 

                  <el-table-column
                    prop="label"
                    label="组串"
                    width="200px"
                    >								
                  </el-table-column>
                  
                    <el-table-column v-for="(item,i) in PVHeadList" :key="i"                   
                      :prop="item.field"
                      :label="item.label"
                      >								
                    </el-table-column>
                  
                  
              </el-table>
            </div> -->

            <div class="flex-flex-end">
                <el-date-picker type="date" v-model="realTime"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" 
                :picker-options="dialogPickerOptions" @change="dateChange" :clearable="false" :editable="false"></el-date-picker>
              </div>
            <div class="mt-30" id="chartsBox" ref="chartContainer" v-if="showChart">

            </div>
            <no-data v-else></no-data>
          </el-col>
      </el-row>
  </div>
</template>

<script>
  import commonBase from './common'
  import * as echarts from 'echarts';
  import {getListByRandomInt} from '@/utils/index'
  import { getTodayChartsData , getStatisticsData} from '@/api/device'
  import CountTo from 'vue-count-to'
  import noData from '@/components/common/noData.vue'

  export default {
    // name:"",
    data(){
      return{
        realTime:this.$baseUnit.getOnTime('y-m-d'),
        dialogPickerOptions:{
          disabledDate: (time) => {
            return time.getTime() > Date.now()
          },
        },        
        chart:null,
        statisticsList:[
          {label:'SOC', value: 15.56, unit:'%' ,field:'soc'},
          {label:this.$t('charge_power_rate_n_ser'), value: 15.56, unit:'W' ,field:'chargePower'},
          {label:this.$t('discharge_power_rate_n_ser'), value: 15.56, unit:'W' ,field:'dischargePower'},
          {label:this.$t('battery_voltage'), value: 15.56, unit:'V' ,field:'batVoltage'},
          {label:this.$t('battery_current'), value: 15.56, unit:'A' ,field:'batCurrent'},
          // {label:'当日充电', value: 15.56, unit:'kWh' ,field:''},
          // {label:'当日放电', value: 15.56, unit:'kWh' ,field:''},
          {label:this.$t('battery_throughput_total'), value: 15.56, unit:'kWh' ,field:'dischargeTotal'},
        ],
        tableData:[
          {label: this.$t('rOkLAXYc_enpbWdVj_tKIdF'), pv1:'', pv2:'', pv3: '', pv4:''},
          {label: this.$t('auLNrOST_oNvCctpz_dscuB'), pv1:'', pv2:'', pv3: '', pv4:''},
        ],
        PVHeadList:[//对应表格pv数量和字段
          {field:'pv1', label:"PV1"},
          {field:'pv2', label:"PV2"},
          {field:'pv3', label:"PV3"},
          {field:'pv4', label:"PV4"},
        ],
        //表格配置
        tableStyleConfig:this.$store.getters['table/getTableStyleConfig'],
        showChart:false,
      }
    },
    components:{commonBase, CountTo, noData},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    computed:{
     
    },   
    watch:{},
    created(){},
    mounted(){
      //获取图表数据
      this.getTodayChartsData();

      // 获取统计数据
      this.getStatisticsData(); 

      // this.initCharts();

       //监听全局窗口变化，图表重载
      this.windowResize()
    },
    methods:{
      //图表根据后端返回字段定义文案
      getTextByServerField(field){
        if(field == 'chargePower') return this.$t('charge_power_rate_n_ser');
        if(field == 'dischargePower') return this.$t('discharge_power_rate_n_ser');
        return field
      },
      /**
       * 初始化图表数据
       * @param {Array} xAxisData x轴数据 例如：['00:00', '00:01', '00:02', '00:03', '00:04', '00:05','00:06']
       * @param {Object} seriesData 系列数据 ，例如：{'pac':[1,2,3],'ppv':[4,5,6]}
       * 
      */
      initCharts(xAxisData, seriesData){
        if(!xAxisData || !seriesData) {          
          return;
        }
        
        if(this.chart) this.chart.clear();

        const chartContainer = this.$refs.chartContainer;
        this.chart = echarts.init(chartContainer);
        
        let _seriesData = [];
        let seriesDataPropList = Object.keys(seriesData);
        seriesDataPropList.forEach((item,index)=>{
          let unit = item == "soc" ? ' %' : ' W';//soc(电量)
          _seriesData.push({
            type: 'line',
            smooth: true,
            symbol: 'none',
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](index),
            name:this.getTextByServerField(item),
            data:seriesData[item],
            yAxisIndex: item == "soc" ? 1 : 0,
            tooltip: {
              valueFormatter: function (value) {                
                return value + unit;
              }
            },
          })
        });


        const option = {
          color:this.$store.getters['echartsConfig/getColorList'],
          title: {
            text: null
          },
          xAxis: {
            type: 'category',
            data: xAxisData,
          },
          legend:{
            left: 'center',
            bottom: 0,
          },
          tooltip:{
            trigger:'axis'
          },
          grid: {
              left: '1%',
              right: '1%',
              bottom: '8%',
              top: '12%',
              containLabel: true
          },
          yAxis:  [
            {
              type: 'value',
              axisLabel: {
                formatter: '{value} W'
              }
            },
            {
              type: 'value',
              // name: 'Soc',
              min: 0,
              max: 100,
              // interval: 5,
              axisLabel: {
                formatter: '{value} %'
              }
            }
          ],
          series: _seriesData
        };

        this.chart.setOption(option);
      },
      async windowResize(){
          window.addEventListener('resize',  this.resizeCharts);
      },
      resizeCharts(){
        this.chart && this.chart.resize();
      },
      dateChange(){
        // this.initCharts();
        this.getTodayChartsData();
      },
       //获取请求参数
       getQueryParam(){
        let deviceInfo = this.$store.getters['deviceDetails/getDeviceInfo'];
        let StartAndEndDate = this.$baseUnit.getStartAndEndDate(this.realTime);
        let res = {
          serialNum: deviceInfo.mainId,
          parentDeviceType: deviceInfo.deviceTypeName,
          startTime: StartAndEndDate.startTime,
          endTime: StartAndEndDate.endTime,
        };
        return res
      },
      //获取图表数据
      async getTodayChartsData(){
        let params = this.getQueryParam();
        let data = await getTodayChartsData(params);
        if(data.code !== 200){
          this.showChart = false;
          return;
        }
        let chartData = data.data;
        if(JSON.stringify(chartData) == "{}"){//无数据
          this.showChart = false;
        }else{
          this.showChart = true;

          //根据后端返回数据清洗为图表数据
          let params = this.getChartDataByServerData(chartData)

          this.$nextTick(()=>{
            this.initCharts(params.xAxisData, params.oList)
          });
          
        }
      },
      //根据后端返回数据清洗为图表数据
      getChartDataByServerData(chartData){
        let xAxisData = Object.keys(chartData);
        let list = Object.values(chartData);
        let propList = Object.keys(list[0]);
        let oList = {};
        propList.forEach((child)=>{
          oList[child] = [];
        });

        list.forEach((item)=>{
          for(let key in oList){
            oList[key].push(item[key])
          }
        });
        return {xAxisData,oList}
      },
      //获取图表数据
      async getStatisticsData(){
        let params = this.getQueryParam();
        let data = await getStatisticsData({serialNum: params.serialNum, deviceType:params.parentDeviceType});
        console.log('统计数据：',data)
        let res = data.data;
        if(res && JSON.stringify(res) != ''){
          //统计数据回写
          this.statisticsList.forEach((item)=>{
            item.value = res[item.field]
          });         
        }
        else{
          this.statisticsList.forEach((item)=>{
            item.value = ''
          })
        }
      },
    },
    destroyed(){//注销监听器和图表，防止内存过意
      window.removeEventListener('resize',this.resizeCharts);
      if (this.chart) this.chart.dispose();
    },
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>

// .base-box-style{ 
//   #chartsBox{width: 100%;height: 500px;}
//   .statistics-ul-item{
//     box-sizing: border-box;
//     font-size: 14px;
    
//     .statistics-ul-item-line{
//       margin: 20px 20px 0px 20px;
//       height: 3em;
//     }
//     .statistics-ul-item-div{
//       width: calc(100% - 21px);
//       text-align: center;
//     }
//   }
// }
</style>