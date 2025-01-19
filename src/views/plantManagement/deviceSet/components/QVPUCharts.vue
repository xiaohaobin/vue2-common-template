<template>
  <div class="charts-container" ref="chartContainer" ></div>
</template>

<script>
import * as echarts from 'echarts';
  export default {
    name:"QVPUCharts",
    data(){
      return{
        chart:null,
      }
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{//1 QV;2 PU
      chartType:{
        type:[String,Number],
        default:1
      },
      chartData:{
        type:Array,
        default(){
          return []
        }
      }
    }, 
    computed:{
      chartTxtParam(){
        return {
          "1":{//QV曲线配置
              xAxis_title_text:this.$t('UXNiwHPG_PMSBylAd_FFQvx') + `（V）`,/*电网电压*/
              yAxis_title_text:this.$t('VBSofLrs_HHUlxwFG_ZPfkY') + `（%）`,/*无功功率百分比*/
              series_text:this.$t('kIucypNR_HDXTnRgD_FzFQo'),//`QV曲线`,
              title1:'Q',
              title2:'V',
          },
          "2":{//PU曲线配置
              xAxis_title_text:this.$t('UXNiwHPG_PMSBylAd_FFQvx') + `（V）`,/*电网电压*/
              yAxis_title_text:this.$t('KYQiGBCX_loKQoGMe_JWcUK') + `（%）`,/*有功功率百分比*/
              series_text: this.$t('NhihQEDA_RsxQrTyX_SeKWs'),//`PU曲线`,
              title1:'P',
              title2:'U',
          },
        }
          
      },
    },   
    watch:{},
    created(){},
    mounted(){
      let mainData = this.getChartData(this.chartData,this.chartType);
      this.initCharts(mainData.xAxisData, mainData.yAxisData);

      //监听全局窗口变化，图表重载
      this.windowResize();
    },
    methods:{
      //监听全局窗口变化，图表重载
      async windowResize(){
          window.addEventListener('resize',  this.resizeCharts);
      },
      resizeCharts(){
        this.chart && this.chart.resize();
      },
      /**
       * // var chartData = [{"q":48.4,"v":0},{"q":48.4,"v":358.5},{"q":100,"v":366.5},{"q":100,"v":430.2},{"q":48.4,"v":438.2},{"q":48.4,"v":796.7}];
                        // var chartData2 =  [{"p":100,"u":0},{"p":100,"u":372.4},{"p":20,"u":358.5}];
    
       * // 根据后台数据，图表业务类（PU，QV），获取图表数据
       * @param {Array} chartData QV 、PU图表数据
       * @param {Number} chartType 图表类型，1代表QV，2代表PU；默认1
       * */
      getChartData(chartData,chartType=1){
        let xCoordinate = [];
        let yValue = [];
        chartData.forEach(function (item) {
            if(chartType === 1){
                xCoordinate.push( item['v'] )
                yValue.push( item['q'] )
            }else if(chartType === 2){
                xCoordinate.push( item['u'] )
                yValue.push(item['p'])
            }
        });
        return {
          xAxisData:xCoordinate, yAxisData:yValue
        }
      },
      //初始化图表
      initCharts(xAxisData, seriesData){
        if(!xAxisData || !seriesData) {          
          return;
        }
        
        if(this.chart) this.chart.clear();
        let param = this.chartTxtParam[this.chartType];

        const chartContainer = this.$refs.chartContainer;
        this.chart = echarts.init(chartContainer);
        
        let _seriesData = [{
            type: 'line',
            smooth: true,
            symbol: 'none',
            data:seriesData,
            name:param.series_text,
        }];
        

        const option = {
          color:this.$store.getters['echartsConfig/getColorList'],
          title: {
            text: null
          },
          xAxis: {
            type: 'category',
            // type: 'value',
            axisLabel: {
              formatter: '{value}'
            },
            name:param.xAxis_title_text,
            nameLocation:"end",
            offset:20,
            nameGap:10,
            data: xAxisData,
          },
          legend:{
            left: 'center',
            bottom: 0,
          },
          tooltip:{
            trigger:'axis',
            formatter: function(p, p2) {
              var xAxisName = "";
              var tem = "";
              for (var i = 0; i < p.length; i++) {   
                let sort = p[i]['dataIndex'] + 1;            
                xAxisName = '<div><span class="mr-5" style="color:' + p[i].color + '">\u25CF</span><span>'+ param.title2 + sort + ': </span><b>'  + p[i].axisValue + 'V' + '</b></div>';
            
                tem += '<div><span class="mr-5" style="color:' + p[i].color + '">\u25CF</span><span>'+ param.title1 + sort +
                  ': </span><b>' + (p[i].value) + '%'  + '</b></div>'; 
              }
              return tem + xAxisName ;
            }
          },
          grid: {
              left: '8%',
              right: '15%',
              bottom: '15%',
              top: '12%',
              containLabel: true
          },
          yAxis: {
            type: 'value',
            axisLabel: {
              formatter: '{value}'
            },
            name:param.yAxis_title_text,
            nameLocation:"middle",
            nameGap:60,
          },
          series: _seriesData
        };

        this.chart.setOption(option);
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

<style lang="scss">
.charts-container{
  width: 100%;
  height: 300px;
}
</style>