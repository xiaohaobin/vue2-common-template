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
                <el-date-picker type="date" v-model="realTime"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" :picker-options="dialogPickerOptions" @change="dateChange"></el-date-picker>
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

  export default {
    // name:"",
    data(){
      return{
        realTime:"",
        dialogPickerOptions:{
          disabledDate: (time) => {
            return time.getTime() > Date.now()
          },
        },        
        chart:null,
        statisticsList:[
          {label:this.$t('poKoiLRQ_KnMjwvFr_yyCtG'), value: 15.56, unit:'M/S'},
          {label:this.$t('cavcHmvW_PJBtOLnx_MtXDs'), value: 15.56, unit:'°'},
          {label:this.$t('UThSwMKy_cWpZvWSY_ULpzP'), value: 15.56, unit:'%'},
          {label:this.$t('battery_current'), value: 15.56, unit:'A'},
          {label:this.$t('yXXgOcKS_qKKzapdU_IOhmk'), value: 15.56, unit:'kWh'},
          {label:this.$t('IeTwkWAh_unfuhLSH_pCZFF'), value: 15.56, unit:'kWh'},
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
              // axisLabel: {
              //   formatter: '{value} kW'
              // }
            },
            
          ],
          series: [{
            data: getListByRandomInt(7, 0, 100),
            type: 'line',
            name:this.$t('OXtzJZNK_ipeHPmYY_gaLgq'),//"环境温度",
            smooth: true,
            symbol: 'none',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' ℃';
              }
            },
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](0),
          },{
            data: getListByRandomInt(7, 0, 100),
            type: 'line',
            name:this.$t('rvDGhcez_gKtiCVai_ibFec'),//"面板背面温度",
            smooth: true,
            symbol: 'none',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' ℃';
              }
            },
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](1),
          },
          {
            data: getListByRandomInt(7, 0, 100),
            type: 'line',
            name: this.$t('GnFkJJiK_tXHdmhFd_ZyAjz'),//"日照强度",
            smooth: true,
            symbol: 'none',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' W/m²';
              }
            },
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](2),
          },
          {
            data: getListByRandomInt(7, 0, 100),
            type: 'line',
            name:this.$t('cavcHmvW_PJBtOLnx_MtXDs'),//风向
            smooth: true,
            symbol: 'none',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' °';
              }
            },
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](3),
          },
          {
            data: getListByRandomInt(7, 0, 100),
            type: 'line',
            name:this.$t('poKoiLRQ_KnMjwvFr_yyCtG'),
            smooth: true,
            symbol: 'none',
            tooltip: {
              valueFormatter: function (value) {
                return value + ' M/S';
              }
            },
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](4),
          }
        ]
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
        this.initCharts()
      }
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