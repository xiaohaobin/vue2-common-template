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

            <div class="ml-10 mr-10 mb-20 mt-20">
              <el-table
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
                  
                  
              </el-table>
            </div>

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
          {label:this.$t('SUfbZoVk_ztDjNkoB_UjdOb'), value: 15.56, unit:'kWh', field:'etoday'},
          {label:this.$t('total_power_generate'), value: 15.56, unit:'kWh', field:'etotal'},
          // {label:'有功功率', value: 15.56, unit:'W', field:'ppv'},
          // {label:'无功功率', value: 15.56, unit:'kvcar'},
          // {label:'功率因素', value: 15.56, field:'pf' },
          {label:this.$t('grid_frequency'), langKey:'grid_frequency',value: 15.56, unit:'Hz', field:'fac',},//'电网频率'
        ],
        tableData:[
          {label: this.$t('xjdkAHwS_PizYnnVl_rJvrG') + '（V）', pv1:'', pv2:'', pv3: '', pv4:''},
          {label: this.$t('VPMhZanY_jvsFwhdt_sRJSi') + '（A）', pv1:'', pv2:'', pv3: '', pv4:''},
          {label: this.$t('power_n_ser') + '（W）', pv1:'', pv2:'', pv3: '', pv4:''},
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
    created(){
      // console.log('读取缓存的设备信息：',this.$store.getters['deviceDetails/getDeviceInfo'])      
    },
    mounted(){
      //获取图表数据
      this.getTodayChartsData();

      // 获取统计数据
      this.getStatisticsData();

       //监听全局窗口变化，图表重载
      this.windowResize();
    },
    methods:{
      //重新定义图表ppv和pac文案
      getTextByChartsName(name){
        let res = '';
        switch (name) {
          case 'ppv':
            res = this.$t('EizKhlQz_LrlsYEsy_azWSr');//'输入功率'            
            break;
          case 'pac':
            res = this.$t('pjjGptCA_aPHzQKjv_MSCiW');//'输出功率'            
            break;
          default:
            break;
        }
        return res;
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
          _seriesData.push({
            type: 'line',
            smooth: true,
            symbol: 'none',
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](index),
            name:this.getTextByChartsName(item),
            data:seriesData[item],
            tooltip: {
              valueFormatter: function (value) {                
                return value + ' W';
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
          yAxis: {
            type: 'value'
          },
          series: _seriesData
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
      //获取统计数据数据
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

          //  表格会写
          for(let key in this.tableData[0]){
              if(key.indexOf('pv') >= 0) this.tableData[0][key] = res['v'+key];//vpp 
          }
          for(let key in this.tableData[1]){
              if(key.indexOf('pv') >= 0) this.tableData[1][key] = res['i'+key];//ipv
          }
          for(let key in this.tableData[2]){
              if(key.indexOf('pv') >= 0) this.tableData[2][key] = res['p'+key];//ppv
          }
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

</style>