

import {getListByRandomInt, getFiveMinutes, getArrayMax} from '@/utils/index'
  import diyChartLegend from '@/components/common/diyChartLegend'
  import diyTab from '@/components/common/diyTab'
  import stepIndex from '@/views/intelligent/components/stepIndex.vue'
  import noData from '@/components/common/noData'
  import * as echarts from 'echarts';
  import { smartPlanningChart, revenueChart, priceChart} from '@/api/intelligent'

export const planDetailsMinxins = {   
  data(){
    return{
      realTime:this.$baseUnit.getOnTime('y-m-d'),
      realTime2:this.$baseUnit.getOnTime('y-m'),
      realTime3:this.$baseUnit.getOnTime('y-m-d'),
      currDateType:1,
      buttonListForDateType:[
        {label:'月',id:1},
        {label:'年',id:2},
        {label:'近5年',id:3},
      ],
      dialogPickerOptions:{
        disabledDate: (time) => {
          return time.getTime() > Date.now()
        },
      },  
      chart_1:null,
      chart_2:null,
      chart_3:null,     
      diyTabList:[
        {id:1,name:'AI 计划', active:true, imgUrl:require('@/assets/smartCharts/AI-initiatives.png')},
        {id:2,name:'收益', active:false, imgUrl:require('@/assets/smartCharts/income.png')},
        {id:3,name:'电价走势图', active:false, imgUrl:require('@/assets/smartCharts/electricity-price-trends.png')},
      ],
      currDiyTabSort:1,
      /**
     * 图表根据后端返回字段定义文案
    */
      chartsFieldList_1:[
        {text:'AI计划-电池功率', unit:'%', field:'p_percent', type:'chart_1', disabled: false ,notice:'由AI每天为该设备生成的调度电池计划。可以通过公式，计算出计划的电池功率。计划电池功率=AI计划_电池功率(%)*电池的额定功率'},
        {text:'电池充电功率', unit:'kW', field:'chargePower', type:'chart_1',disabled: false ,notice:"当前设备下总的电池充电功率的和，图表中展示当前时刻，前后近10min数据之和的平均值"},
        {text:'电池放电功率', unit:'kW', field:'dischargePower', type:'chart_1',disabled: false ,notice:"当前设备下总的电池放电功率的和。图表中展示当前时刻，前后近10min数据之和的平均值。"},
        {text:'AI计划-自动防逆流', unit:'', field:'anti_reverse_enabled',disabled: false ,notice:"由AI每天为该设备生成的防逆流计划。0，代表禁止；1代表使能。"},
        {text:'馈电功率', unit:'kW', field:'reverActivePower', type:'chart_1',disabled: false ,notice:"从当前设备接入的电表来获取，无电表时，数据为0。"},
        {text:'取电功率', unit:'kW', field:'activePower', type:'chart_1',disabled: false ,notice:"从当前设备接入的电表来获取，无电表时，数据为0。"},
      ],
      chartsFieldList_2:[
        {text:'AI调度-收益', unit:'rmb/kWh', field:'incomeTotal', type:'chart_2',disabled: false ,notice:[
          '使用AI策略，通过下述公式计算的总收益为AI调度-收益。',
          '总收益 = 光伏收益+储能收益',
          '光伏收益 = 光伏并网电量*售电电价+自发自用电量*购电电价',
          '储能收益 = 套利收益 = 储能自发自用电量* 购电电价 + 储能并网电量*售电电价- 储能从电网充电电量*购电电价'
        ]},
        {text:'默认策略-收益', unit:'rmb/kWh', field:'incomeTotalDefault', type:'chart_2',disabled: false ,notice:[
          '默认机器处于负载优先的策略，通过下述公式计算的总收益为默认策略-收益',
          '总收益 = 光伏收益+储能收益',
          '光伏收益 = 光伏并网电量*售电电价+自发自用电量*购电电价',
          '储能收益 = 套利收益 = 储能自发自用电量* 购电电价 + 储能并网电量*售电电价- 储能从电网充电电量*购电电价'
        ]},
      ],
      chartsFieldList_3:[
        {text:'基准取电电价', unit:'rmb/kWh', field:'charge_price', type:'chart_3', disabled: false ,},
        {text:'基准馈电电价', unit:'rmb/kWh', field:'discharge_price', type:'chart_3', disabled: false ,},
        {text:'馈电电价(含税)', unit:'rmb/kWh', field:'discharge_price_rate', type:'chart_3',disabled: false ,notice:'馈电电价（含税）=基准馈电电价+馈电税率'},
        {text:'取电电价(含税)', unit:'rmb/kWh', field:'charge_price_rate', type:'chart_3', disabled: false ,notice:'取电电价（含税）=基准取电电价+取电税率'},
      ],
      commonXAxisData:getFiveMinutes(30),
      parentParam:{},
      dialogFormVisible: false,
      stepIndexDOMKey:+ new Date(),
      isCreatedFinished:false,
      /*缓存上次realTime2设置的日期*/
      realTime2Session:{
        "1": this.$baseUnit.getOnTime('y-m'),
        "2": new Date().getFullYear()+'',
        "3": new Date().getFullYear()+'',
      },
      /*第三步骤图表电价来源相关信息*/
      pricingCategory:{
        "plantId": null,
        "id": 3,
        "source": "nordpool",
        "region": "Norway",
        "region_abbreviation": "NO3",
        "package_discharge_rate": null,
        "package_charge_rate": null,
        "timeResolution": "60"
      },
      isNoData:false,
      isNoData_1:false,
      isNoData_2:false,
      isNoData_3:false,
      showCharts: true,
     
    }
  },
  components:{diyChartLegend, stepIndex, noData, diyTab},
  // provide(){//提供给子组件的参数
  //     return {
  //         superParams:this
  //     }
  // },
  // inject: ['superParams'],//父组件提供参数
  props:{}, 
  computed:{
    getFormatByCurrDateType(){
      if(this.currDateType == 1){
        return 'yyyy-MM'
      }else if(this.currDateType == 2){
        return 'yyyy'
      }else if(this.currDateType == 3){
        return 'yyyy'
      }
    },
    getTypeByCurrDateType(){
      if(this.currDateType == 1){
        return 'month'
      }else if(this.currDateType == 2){
        return 'year'
      }else if(this.currDateType == 3){
        return 'year'
      }
    },
    //关于日期的图2参数
    dateParamsForCharts2(){
      let date = {};
      if(this.currDateType == 1){
        let dateList = this.realTime2.split('-');
        date.year = dateList[0];
        date.month = dateList[1]*1;
      }else if(this.currDateType == 2){
        date.year = this.realTime2
      }else if(this.currDateType == 3){
        date.year = this.realTime2
      }
      return date
    }
  },   
  watch:{},
  created(){
    
  },
  mounted(){
   
  },
  methods:{
    initParam(){
      let routeParams = this.$route.params;
      if(JSON.stringify(routeParams) == "{}"){
        let intelligentMoreParams = sessionStorage.getItem("intelligent-more-params");
        if(intelligentMoreParams) {
          intelligentMoreParams = JSON.parse(intelligentMoreParams);

          //重新初始化基础参数
          //获取智能调度中电价来源
          this.$store.dispatch('common/getRegionMap');

          // //获取智能调度中oc取电馈电电价列表
          this.$store.dispatch('common/getPriceMapByOctopus')
        }else{
          //直接打开无参数传递情况，跳转智能调度列表页
          this.$router.push(
            { 
              name: 'IntelligentIndex',
            }
          );
        }
        routeParams = intelligentMoreParams;
      }
      this.parentParam = routeParams;
    },
    //监听全局窗口变化，图表重载
    async windowResize(){
        window.addEventListener('resize',  this.resizeCharts);
    },
    resizeCharts(){
      if(this.currDiyTabSort === 1){
        this.chart_1 && this.chart_1.resize();
      } 
      else if(this.currDiyTabSort === 2){
        this.chart_2 && this.chart_2.resize();
      } 
      else if(this.currDiyTabSort === 3){
        this.chart_3 && this.chart_3.resize();
      } 
    },
    tabClick(item){
      this.currDiyTabSort = item.id;
      // if(this.currDiyTabSort == item.id) return;
      // this.diyTabList.forEach(item => {
      //   item.active = false;
      // });
      // item.active = true;
      // this.currDiyTabSort = item.id;
      
      //根据tab索引加载图表
      this.loadChartsByTabIndex();
    },
    //根据tab索引加载图表
    loadChartsByTabIndex(n){
      this.isNoData = true;
      this.showCharts = true;
      if(n) this['isNoData_' + n] = true;
      let sort = n === undefined ? this.currDiyTabSort : n;
      let fn = 'renderChart_'+ sort;
      this.$nextTick(()=>{
        this[fn]( this['chartsFieldList_'+sort] );
      });
    },
    dateChange(n){
      //根据tab索引加载图表,移动端的时候不需要传递参数
      this.loadChartsByTabIndex(this.$isMobile() ? n : undefined);
      if(this.currDiyTabSort == 2 || n === 2){//图表2的日期组件变化，进行存储上一次设置的日期
        this.realTime2Session[this.currDateType] = this.realTime2
      }
    },
    /**
     * 图表根据后端返回字段定义文案
     * @param {String} field 后端返回字段
     * AI计划-电池功率(%) p_percent
     * 电池充电功率(kW) chargePower
     * 电池放电功率(kW) dischargePower
     * AI计划-自动防逆流 anti_reverse_enabled
     * 馈电功率(kW) reverActivePower
     * 取电功率(kW) activePower
     * 
     * AI调度-收益(rmb/kWh) incomeTotal 
     * 默认策略-收益(rmb/kWh) incomeTotalDefault
     * 
     * 基准取电电价(rmb/kWh) charge_price
     * 基准馈电电价 (rmb/kWh) discharge_price
     * 馈电电价（含税）(rmb/kWh) discharge_price_rate
     * 取电电价（含税）(rmb/kWh) charge_price_rate
     * 
    */
    getTextAndUnitByServerField(field){

      let res = {text:'',unit:''};
      let chartsFieldList = this.chartsFieldList_1.concat(this.chartsFieldList_2, this.chartsFieldList_3);
      let items = chartsFieldList.filter(item => {
        if(item.field == field) return item;
      });
      return items[0] || res;
    },
    chartsCommonOption (xAxisData,_seriesData,param){
      let res = {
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
            left: '5%',
            right: '5%',
            bottom: '5%',
            top: '12%',
            containLabel: true
        },
        yAxis: {
          type: 'value'
        },
        series: _seriesData
      };
      if(param) res = {...res,...param};
      return res;   
    },
    /**
     * 过滤图表数据,返回系列数据和对应颜色表
     * 
    */
    filtersSeriesData(paramList, seriesData){
      let resColorList = [];
      let colorList = this.$store.getters['echartsConfig/getColorList'];
      if(paramList){
        let disabledFields = [];
        
        
        paramList.forEach((item,index)=>{
          if(item.type && item.disabled) {
            disabledFields.push(item.field);
          }else{
            resColorList.push(colorList[index])
          }
        });
        disabledFields.forEach((item)=>{
          delete seriesData[item];
        });
        return [seriesData, resColorList]
      }else{
        return [seriesData, colorList]
      }
     
    },
    /**
     * 渲染图表1[AI 图表]
     * @param {Array} paramList 字段系列对应参数表
    */
    async renderChart_1(paramList) {
      try {
        let res = await smartPlanningChart({
          plantId: this.parentParam.plantId,
          startTime:this.realTime + ' 00:00:00',
          endTime:this.realTime + ' 23:59:59',
        });
        
        if(res.code !== 200 || !(res.data && res.data.keys && res.data.keys.length)) {
          this.isNoData = true;
          this.isNoData_1 = true;
          this.showCharts = !this.isNoData;
          return;
        }      
       
        this.isNoData = false;
        this.isNoData_1 = false;
        
        let xAxisData = res.data.keys;
         /**
           * * AI计划-电池功率(%) p_percent
         * 电池充电功率(kW) chargePower
         * 电池放电功率(kW) dischargePower
         * AI计划-自动防逆流 anti_reverse_enabled
         * 馈电功率(kW) reverActivePower
         * 取电功率(kW) activePower
           * 
          */
         //需要除以1000的字段 ;后端返回的单位是W
         let kWUnitFieldList = ['chargePower', 'dischargePower', 'reverActivePower', 'activePower'];
          for(let key in res.data.value){
            res.data.value[key] = res.data.value[key].map((item)=>{
              return kWUnitFieldList.includes(key) ? (item/1000) : (item*1);
            })
          }
          let seriesData = res.data.value;
          //过滤图表数据
          let filterData = this.filtersSeriesData(paramList, seriesData);
          seriesData = filterData[0];
          let colorList = filterData[1];
          this.initChart_1(xAxisData, seriesData, colorList);
      } catch (error) {
        
      }
     
    },
     /**
     * 渲染图表2
     * @param {Array} paramList 字段系列对应参数表
    */
    async renderChart_2(paramList) {        
      try {
        let params = {
          plantId: this.parentParam.plantId,
          dateType: this.currDateType,
        };
        
        let res = await revenueChart({...params, ...this.dateParamsForCharts2});

        if(res.code !== 200 || !(res.data && res.data.length )) {
          this.isNoData = true;
          this.isNoData_2 = true;
          this.showCharts = !this.isNoData;
          return;
        }      
       
        this.isNoData = false;
        this.isNoData_2 = false;
        
        //设置单位,同一个
        this.chartsFieldList_2.forEach((item)=>{
          item.unit = res.data[0].unit;
        });

        let xAxisData = [];
         /**
        * AI调度-收益(rmb/kWh) incomeTotal 
      * 默认策略-收益(rmb/kWh) incomeTotalDefault
        * 
        */
        let seriesData = {
          incomeTotal:[],
          incomeTotalDefault:[],
        };
        res.data.forEach((item)=>{
          xAxisData.push( item.dataTime );
          seriesData.incomeTotal.push( item.incomeTotal * 1 );
          seriesData.incomeTotalDefault.push( item.incomeTotalDefault * 1 );
        });

         //过滤图表数据
         let filterData = this.filtersSeriesData(paramList, seriesData);
        seriesData = filterData[0];
        let colorList = filterData[1];
        this.initChart_2(xAxisData, seriesData, colorList);

      } catch (error) {
        
      }
       
     
    },
    /**
     * 渲染图表3
     * @param {Array} paramList 字段系列对应参数表
    */
    async renderChart_3(paramList) {
      try {
        
        let res = await priceChart({
          plantId: this.parentParam.plantId,
          date: this.realTime3
        });
       
        if(res.code !== 200 || !(res.data && res.data.time && res.data.time.length)) {
          this.isNoData = true;
          this.isNoData_3 = true;
          this.showCharts = !this.isNoData;
          return;
        }      
        this.isNoData = false;
        this.isNoData_3 = false;

        //设置电价来源参数
        this.pricingCategory = res.data.pricingCategory;
        //设置单位,同一个
        this.chartsFieldList_3.forEach((item)=>{
          item.unit = res.data.unit
        });

        /**
        * 基准取电电价(rmb/kWh) charge_price
        * 基准馈电电价 (rmb/kWh) discharge_price
        * 馈电电价（含税）(rmb/kWh) discharge_price_rate
        * 取电电价（含税）(rmb/kWh) charge_price_rate
          * 
        */
        let seriesData = {
          charge_price: res.data.charge_price.map((item)=>{ return item *1}),
          discharge_price: res.data.discharge_price.map((item)=>{ return item *1}),
          discharge_price_rate: res.data.discharge_price_rate.map((item)=>{ return item *1}),
          charge_price_rate: res.data.charge_price_rate.map((item)=>{ return item *1}),
        };
        let xAxisData = this.commonXAxisData;
        //过滤图表数据
        let filterData = this.filtersSeriesData(paramList, seriesData);
        seriesData = filterData[0];
        let colorList = filterData[1];
        this.initChart_3(xAxisData, seriesData, colorList);

      } catch (error) {
        
      }
    },
    diyTooltipFormatter(params){  
      let _this = this;      
      return {
        tooltip:{
          trigger:'axis',
          formatter: function(p, p2) {
            var xAxisName = "";
            var tem = "";
            for (var i = 0; i < p.length; i++) {
              xAxisName = '<div>' + _this.realTime + ' ' + p[i].axisValue + '</div>';
              tem += '<div><span class="mr-5" style="color:' + p[i].color + '">\u25CF</span><span>' + p[i].seriesName +
                ': </span><b>' + (p[i].value) + '</b></div>'
            }
            return xAxisName + tem;
          }
        },
        
      }
    },
     /**
     * 初始化图表1数据
     * @param {Array} xAxisData x轴数据 例如：['00:00', '00:01', '00:02', '00:03', '00:04', '00:05','00:06']
     * @param {Object} seriesData 系列数据 ，例如：{'pac':[1,2,3],'ppv':[4,5,6]}
     * @param {Array} colorList 
     * 
    */
    initChart_1(xAxisData, seriesData, colorList){
      let _this = this;
      if(!xAxisData || !seriesData) {          
        return;
      }
      
      if(this.chart_1) this.chart_1.clear();

      const chartContainer = this.$refs['chartContainer_1'];
      this.chart_1 = echarts.init(chartContainer);
      
      let _seriesData = [];
      let seriesDataPropList = Object.keys(seriesData);
      // 统计所有数据中最大值数组
      let staticMaxArray = [];
      seriesDataPropList.forEach((item,index)=>{
        let {text,unit} = this.getTextAndUnitByServerField(item);
        if(item !== 'anti_reverse_enabled'){
          _seriesData.push({
            type: 'line',
            smooth: true,
            // symbol: 'none',
            areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](index, colorList ? colorList[index] : undefined),
            name:item,
            unit:unit,
            data:seriesData[item],
            yAxisIndex: ['p_percent'].includes(item) ? 1 : 0,
           
          });
          if(!['p_percent'].includes(item)) staticMaxArray = staticMaxArray.concat(seriesData[item]);
          
        }
        
      });

      //获取图表中所有系列中最大值
      let maxNumber = getArrayMax(staticMaxArray);
      maxNumber = Math.ceil(maxNumber);
      let minNumber = -maxNumber;
      
      let yAxisAndTooltipParam = {
        legend:{
          show:false,
        },
        tooltip:{
          trigger:'axis',
          formatter: function(p, p2) {
            var xAxisName = "";
            var tem = "";
            var autoAntiReverseTxtTooltip = "";
            let sort = p[0]['dataIndex'];
            //AI计划-自动防逆流 anti_reverse_enabled   
            autoAntiReverseTxtTooltip = `<div><span>AI计划-自动防逆流: </span><b>${seriesData['anti_reverse_enabled'][sort] == 1 ? '使能' : '禁止'}</b></div>`;

            for (var i = 0; i < p.length; i++) {               
              xAxisName = '<div>' + _this.realTime + ' ' + p[i].axisValue + '</div>';
              //定义单位
              let {text,unit} = _this.getTextAndUnitByServerField(p[i].seriesName);
              if(unit == 'kW') p[i].value = Number( (p[i].value).toFixed(3) );

              tem += '<div><span class="mr-5" style="color:' + p[i].color + '">\u25CF</span><span>' + text +
                ': </span><b>' + (p[i].value) +  unit + '</b></div>'; 
            }
            return xAxisName  + autoAntiReverseTxtTooltip + tem;
          }
        },
        yAxis:  [
          {
            type: 'value',
            axisLabel: {
              formatter: '{value} '
            },
            name:"功率（kW）",
            nameLocation:"middle",
            nameGap:60,
            min: maxNumber,
            max: minNumber,
          },
          {
            type: 'value',
            name:"AI计划-电池功率(%)",
            nameLocation:"middle",
            nameGap:60,
            min: -100,
            max: 100,
            // interval: 5,
            axisLabel: {
              formatter: '{value} %'
            }
          }
        ],
      };

      let option = this.chartsCommonOption(xAxisData, _seriesData, yAxisAndTooltipParam);
      if(colorList) option.color = colorList;
      this.chart_1.setOption(option);

      this.$nextTick(()=>{
        this.showCharts = !this.isNoData;
      })
    },
    initChart_2(xAxisData, seriesData, colorList){
      if(!xAxisData || !seriesData) {          
        return;
      }
      
      if(this.chart_2) this.chart_2.clear();

      const chartContainer = this.$refs['chartContainer_2'];
      this.chart_2 = echarts.init(chartContainer);
      
      let _seriesData = [];
      let seriesDataPropList = Object.keys(seriesData);
      let titleUnit = '';
      seriesDataPropList.forEach((item,index)=>{
        let {text,unit} = this.getTextAndUnitByServerField(item);
        titleUnit = unit;
        _seriesData.push({
          type: 'bar',
          name:text,
          data:seriesData[item],
          tooltip: {
            valueFormatter: function (value) {   
              return value + ' ' +unit;
            }
          },
          showBackground: true,
          barMaxWidth:'20%',
          itemStyle: {
            normal: {
              //这里设置柱形图圆角 [左上角，右上角，右下角，左下角]
              barBorderRadius:[8, 8, 0, 0],
            }
          },
        })
      });

      let option = this.chartsCommonOption(xAxisData, _seriesData,{
        yAxis:  [
          {
            type: 'value',
            axisLabel: {
              formatter: '{value}'
            },
            name:titleUnit,
            nameLocation:"middle",
            nameGap:60,
          },
        ],
        legend:{
          show:false,
        },
      });
      if(this.currDateType == 1 && !this.$isMobile()){//年月日期的事后，处理下图表X轴数据过多倾斜标识问题
        option.xAxis.axisLabel = {
          interval:0, //坐标刻度之间的显示间隔，默认就可以了（默认是不重叠）
          rotate:45   //调整数值改变倾斜的幅度（范围-90到90）
        };
      }

      if(colorList) option.color = colorList;
      this.chart_2.setOption(option);

      this.$nextTick(()=>{
        this.showCharts = !this.isNoData;
      })
    },
    initChart_3(xAxisData, seriesData, colorList){
      let _this = this;
      if(!xAxisData || !seriesData) {          
        return;
      }
      
      if(this.chart_3) this.chart_3.clear();

      const chartContainer = this.$refs['chartContainer_3'];
      this.chart_3 = echarts.init(chartContainer);
      
      let _seriesData = [];
      let seriesDataPropList = Object.keys(seriesData);
      let titleUnit = '';
      seriesDataPropList.forEach((item,index)=>{
        let {text,unit} = this.getTextAndUnitByServerField(item);
        titleUnit = unit;
        _seriesData.push({
          type: 'line',
          smooth: true,
          // symbol: 'none',
          areaStyle: this.$store.getters['echartsConfig/getAreaStyleBySort'](index, colorList ? colorList[index] : undefined),
          name:text,
          data:seriesData[item],
          // tooltip: {
          //   valueFormatter: function (value) {   
          //     return value + ' ' +unit;
          //   }
          // },
        })
      });

      let option = this.chartsCommonOption(xAxisData, _seriesData,{
        yAxis:  [
          {
            type: 'value',
            axisLabel: {
              formatter: '{value}'
            },
            name:titleUnit,
            nameLocation:"middle",
            nameGap:60,
          },
        ],
        legend:{
          show:false,
        },
        tooltip:{
          trigger:'axis',
          formatter: function(p, p2) {
            var xAxisName = "";
            var tem = "";
            for (var i = 0; i < p.length; i++) {               
              xAxisName = '<div>' + _this.realTime3 + ' ' + p[i].axisValue + '</div>';
          
              tem += '<div><span class="mr-5" style="color:' + p[i].color + '">\u25CF</span><span>' + p[i].seriesName +
                ': </span><b>' + (p[i].value) + ' ' +titleUnit + '</b></div>'; 
            }
            return xAxisName + tem;
          }
        },
      });
    
      if(colorList) option.color = colorList;
      this.chart_3.setOption(option);

      this.$nextTick(()=>{
        this.showCharts = !this.isNoData;
      })
    },
    //处理渐变色颜色
    handleColorList(colorList){
      let colorList2 = JSON.parse(JSON.stringify(colorList));
      colorList2.reverse();

      return [
        getGradientColor(colorList), getGradientColor(colorList2),
      ]

      /**
       * 获取渐变色
       * */				
      function getGradientColor(colorList,isReverse) {
        return new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: colorList[0] },
          // { offset: 0.5, color: '#188df0' },
          { offset: 1, color: colorList[1] }
        ]);

      }
    },
    //表1图例点击，过字段系列
    legendItemClickFn1(param){
      this.renderChart_1(param.list);
    },
    legendItemClickFn2(param){
      this.renderChart_2(param.list);
    },
    legendItemClickFn3(param){
      console.log(param,"param")
      this.renderChart_3(param.list);
    },
    editHandleClick(){
        this.dialogFormVisible = true
    },
    closedDialog(){
      // this.$nextTick(()=>{
      //   if(this.isCreatedFinished) this.stepIndexDOMKey = (+ new Date());
      // })
    },
    //最终创建完成
    createdFinished(){        
      this.isCreatedFinished = true;
      this.dialogFormVisible = false;
      
    },
    openDialog(){
      this.isCreatedFinished = false
    },
    changeDateType(item,n){
      this.currDateType = item.id;
      this.$nextTick(()=>{
        this.realTime2 = this.realTime2Session[item.id];
        //根据tab索引加载图表
        this.loadChartsByTabIndex(this.$isMobile() ? n : undefined)
      })
    },
   
   
  },
  destroyed(){//注销监听器和图表，防止内存过意
    window.removeEventListener('resize',this.resizeCharts);
    if (this.chart_1) this.chart_1.dispose();
    if (this.chart_2) this.chart_2.dispose();
    if (this.chart_3) this.chart_3.dispose();
  },
  beforeRouteLeave(to, from, next){
    next();
    //   TODO
  },
}