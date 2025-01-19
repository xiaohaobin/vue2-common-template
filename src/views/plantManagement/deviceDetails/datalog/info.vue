<template>
  <div class="base-box-style border base-box-style-max-height">
      <el-row :gutter="20" class="base-box-style-box">
          <el-col :span="7" class="has-right-border" style="height:100%;">
              <common-base></common-base>
          </el-col>
          
          <el-col :span="17" class="pd-20">
            <div class="flex-space-between">
              <div class="fs-16 ml-10">{{$t('realtime_data')}}</div>
              <div class="mr-10">
                <el-date-picker type="date" v-model="realTime"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" :picker-options="dialogPickerOptions" @change="dateChange"></el-date-picker>
              </div>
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
  import noData from '@/components/common/noData.vue'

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
        showChart:false,
      }
    },
    components:{commonBase,noData},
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
      // this.initCharts();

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
          yAxis: {
            type: 'value'
          },
          series: [{
            data: getListByRandomInt(7, -100, 100),
            type: 'line',
            name:this.$t('collector_signal_quality'),//"信号强度",
            color:"#3FC0F3",
            smooth: true,
            symbol: 'none',
            areaStyle: {}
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

.base-box-style{ 
  #chartsBox{width: 100%;height: 500px;}
}
</style>