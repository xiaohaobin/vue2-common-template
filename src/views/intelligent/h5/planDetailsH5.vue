<template>
    <div class="plan-details-box base-box-style" :class="'plan-details-box-mobile'">
      <div :class="'flex-warp'">
        <!-- AI 计划 sss -->
        <div class="plan-charts-box">
          <div class="smart-chart-box-title mb-5  fs-14 ">
            <img :src="diyTabList[0].imgUrl" alt="" srcset="">
            <span class="smart-chart-box-title-span">{{ diyTabList[0].name }}</span>
          </div>

          <div class="plan-details-date-box flex-center mt-5">
            <el-date-picker type="date" v-model="realTime"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" 
                  :picker-options="dialogPickerOptions" @change="dateChange(1)" :clearable="false" :editable="false"></el-date-picker>
          </div>

          <div class="plan-details-charts-box mt-20 h-100">
            <no-data  v-show="isNoData_1"></no-data>
            <div class="plan-details-charts-item" v-show="!isNoData_1">
              <div id="chart_1" class="plan-details-charts-item-chart-box"  ref="chartContainer_1"></div>
              <!-- 自定义echart legend组件 sss-->
              <diy-chart-legend :legendList="chartsFieldList_1" @legendItemClick="legendItemClickFn1" ></diy-chart-legend>
              <!-- 自定义echart legend组件 eee-->           
            </div>
          </div>
        </div>
        <!-- AI 计划 eee -->

        <!-- 收益 sss -->
        <div class="plan-charts-box">
          <div class="smart-chart-box-title mb-5 flex_flex-start fs-14 ">
            <img :src="diyTabList[1].imgUrl" alt="" srcset="">
            <span class="smart-chart-box-title-span">{{ diyTabList[1].name }}</span>
          </div>

          <div class="plan-details-date-box">
            <div >
              <el-button-group class="flex-center mt-5">
                <el-button :class="currDateType === item.id ? 'date-btn-bg-active' : '' " v-for="(item,index) in buttonListForDateType" :key="index" 
                @click="changeDateType(item,2)" class="w-33 date-btn-bg">{{ item.label }}</el-button>
              </el-button-group>
              <div class="flex-center mt-5">
                <el-date-picker :type="getTypeByCurrDateType" v-model="realTime2"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" :format="getFormatByCurrDateType" :value-format="getFormatByCurrDateType" 
                    :picker-options="dialogPickerOptions" @change="dateChange(2)" :clearable="false" :editable="false"></el-date-picker>
              </div>
            </div>
          </div>
          
          <div class="plan-details-charts-box mt-20 h-100">
            <no-data  v-show="isNoData_2"></no-data>
            <div class="plan-details-charts-item" v-show="!isNoData_2">
              <div id="chart_2" class="plan-details-charts-item-chart-box"  ref="chartContainer_2"></div>
              <!-- 自定义echart legend组件 sss-->
              <diy-chart-legend :legendList="chartsFieldList_2" @legendItemClick="legendItemClickFn2"></diy-chart-legend>
              <!-- 自定义echart legend组件 eee-->
            </div>
          </div>
        </div>
        <!-- 收益 eee -->

        <!-- 电价走势图 sss -->
        <div class="plan-charts-box">
          <div class="smart-chart-box-title mb-5 flex_flex-start fs-14 ">
            <img :src="diyTabList[2].imgUrl" alt="" srcset="">
            <span class="smart-chart-box-title-span">{{ diyTabList[2].name }}</span>
          </div>

          <div class="plan-details-date-box flex-center mt-5">
            <el-date-picker type="date" v-model="realTime3"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" 
                  :picker-options="dialogPickerOptions" @change="dateChange(3)" :clearable="false" :editable="false"></el-date-picker>
          </div>
          
          <div class="plan-details-charts-box mt-20 h-100">
            <no-data  v-show="isNoData_3"></no-data>
            <div class="plan-details-charts-item" v-show="!isNoData_3">
              <div id="chart_3" class="plan-details-charts-item-chart-box"  ref="chartContainer_3"></div>
              <!-- 自定义echart legend组件 sss-->
              <diy-chart-legend :legendList="chartsFieldList_3" @legendItemClick="legendItemClickFn3" ></diy-chart-legend>
              <!-- 自定义echart legend组件 eee-->              
            </div>

          </div>
        </div>
        <!-- 电价走势图 eee -->


    </div>
  </div>
</template>

<script>

  import {planDetailsMinxins} from '@/views/intelligent/minxins/planDetailsMinxins'

  export default {
    name:"PlanDetailsH5",
    mixins:[planDetailsMinxins],
    data(){
      return{}
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    // computed:{},   
    watch:{},
    created(){
      this.initParam();
    },
    mounted(){
        //渲染图表1
      this.renderChart_1();

       //渲染图表2
       this.renderChart_2();

        //渲染图表2
      this.renderChart_3();

      //监听全局窗口变化，图表重载
      this.windowResize();
    },
    methods:{},
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>

.mobile-log-link {
    background: #F4F6F8;
    padding-top: 10px;
}
.plan-details-box{  
    height: 100vh;
    // margin-top: 10px;
    box-sizing: border-box;
    &.plan-details-box-mobile{
      overflow: auto;
    }
    
    &.base-box-style{
      background: $base-page-module-color;
      padding: 20px;
    }
  .plan-details-charts-item{
    width: 100%;
    // min-height: 500px;
    // border: 1px solid #000;
    // height: 300px;
    position: relative;
    .plan-details-charts-item-chart-box{
      width: 100%;
      // min-height: 500px;
      height: 300px;
    }
    .plan-details-charts-item-chart-3-box{
      position: absolute;
      // width: 250px;
      // height: 80px;
      // border: 1xp solid #000;
      bottom: -25px;
      box-shadow: 0px 0px 1px 1px #ddd;
      padding: 0px 10px;
      z-index: 999;
      right: 0;
      bottom: 0;
      border-radius: 8px;
      span{
        color: $Gray-11;
      }
    }
  }
 
}

.smart-chart-box-title img {
    width: 24px;
    height: 24px;
    vertical-align: bottom;
}
.smart-chart-box-title-span {
    margin-left: 5px;
}
button.el-button.date-btn-bg.date-btn-bg-active {
    background: #fff;
    font-weight: bold;
}
button.el-button.date-btn-bg {
    background: rgba(118, 118, 128, 0.12);
    border: none;
    padding-top: 10px;
    padding-bottom: 10px;
    color: #000;
}
</style>