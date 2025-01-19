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
                <li class="statistics-ul-item flex-flex-start"  v-for="(item,index) in statisticsList" :key="index + '_li'">
                      <div>
                        <p>
                          <b class="fs-22 mr-5">{{ item.value }}</b><span v-if="item.unit">{{ item.unit }}</span>                      
                        </p>
                        <p><span>{{ item.label }}</span></p>
                      </div>    
                      <el-divider direction="vertical" :content-position="'center'" v-if="index < statisticsList.length-1" class="statistics-ul-item-line"></el-divider>                                   
                  </li>
              </ul>
            </div>
            <!-- 统计数据eee -->

            <div class="ml-10 mr-10 mb-20 mt-20">
              <!-- <el-table
                :data="tableData"
                stripe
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
                  
                  
              </el-table> -->
            </div>

            <div class="flex-flex-end">
                <el-date-picker type="date" v-model="realTime"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" 
                :picker-options="dialogPickerOptions" @change="dateChange" :clearable="false" :editable="false"></el-date-picker>
              </div>
            <div class="mt-30" id="chartsBox" ref="chartContainer">

            </div>
          </el-col>
      </el-row>
  </div>
</template>

<script>
  import commonBase from './common'
  import * as echarts from 'echarts';
  import {getListByRandomInt} from '@/utils/index'
  import { getTodayChartsData , getStatisticsData} from '@/api/device'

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
          {label:this.$t('power_n_ser'), value: 15.56, unit:'W'},
          {label:this.$t('total_use_energy') , value: 15.56, unit:'kWh'},//'总用电量'
          
        ],
        tableData:[
          {label: this.$t('rOkLAXYc_enpbWdVj_tKIdF'), pv1:10, pv2:20, pv3: 0, pv4:205},
          {label: this.$t('auLNrOST_oNvCctpz_dscuB'), pv1:10, pv2:20, pv3: 0, pv4:205},
        ],
        PVHeadList:[//对应表格pv数量和字段
          {field:'pv1', label:"PV1"},
          {field:'pv2', label:"PV2"},
          {field:'pv3', label:"PV3"},
          {field:'pv4', label:"PV4"},
        ],
        //表格配置
        tableStyleConfig:this.$store.getters['table/getTableStyleConfig'],
      }
    },
    components:{commonBase},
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
      this.initCharts();

      //获取图表数据
      this.getTodayChartsData();

      // 获取统计数据
      this.getStatisticsData();

       //监听全局窗口变化，图表重载
      this.windowResize()
    },
    methods:{
      initCharts(){
        console.log("初始化 echarts")
        if(this.chart) this.chart.clear();

        const chartContainer = this.$refs.chartContainer;
        this.chart = echarts.init(chartContainer);
        

        const option = {
          color:this.$store.getters['echartsConfig/getColorList'],
          title: {
            text: null
          },
          xAxis: {
            type: 'category',
            data: ['00:00', '00:01', '00:02', '00:03', '00:04', '00:05','00:06']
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
            
          ],
          series: [{
            data: getListByRandomInt(7, 0, 500),
            type: 'line',
            name:this.$t('power_n_ser'),
            smooth: true,
            symbol: 'none',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' W';
              }
            },
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](0),
          }]
        };

        this.chart.setOption(option);
      },
      //监听全局窗口变化，图表重载
      async windowResize(){
          window.addEventListener('resize',  this.resizeCharts);
      },
      resizeCharts(){
        this.chart && this.chart.resize();
      },
      dateChange(){
        // this.initCharts()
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
        // console.log('图表数据：',data)
      },
      //获取图表数据
      async getStatisticsData(){
        let params = this.getQueryParam();
        let data = await getStatisticsData({serialNum: params.serialNum, deviceType:params.parentDeviceType});
        // console.log('统计数据：',data)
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
//     // width: 25%;
//     // padding: 0px 10px;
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