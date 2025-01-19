<template>
  <div>
    <div :class="$isMobile() ? 'flex-warp mobile-log-link' : 'flex-space-between pt-10'">
      <el-breadcrumb separator-class="el-icon-arrow-right" class="mb-15">
        <el-breadcrumb-item :to="{ path: '/intelligentManagement/intelligentIndex' }">智能</el-breadcrumb-item>
        <el-breadcrumb-item>动态电价应用</el-breadcrumb-item>
        <el-breadcrumb-item v-if="parentParam.plantName">{{ parentParam.plantName || ''}}  详情</el-breadcrumb-item>
        
      </el-breadcrumb>
      <div :class="$isMobile() ? 'flex-flex-end' : ''"><el-link :underline="false" class="fs-16" @click="editHandleClick">修改计划</el-link></div>      
    </div>
   
    <div class="plan-details-box base-box-style" :class="$isMobile() ? 'plan-details-box-mobile' : ''">
      <div :class="$isMobile() ? 'flex-warp' : 'flex-space-between'">
      
        <diy-tab :list="diyTabList" @tabClick="tabClick"></diy-tab>

        <div class="plan-details-date-box">
          <div v-show="currDiyTabSort === 1">
            <el-date-picker type="date" v-model="realTime"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" 
                  :picker-options="dialogPickerOptions" @change="dateChange" :clearable="false" :editable="false"></el-date-picker>
          </div>
          <div v-show="currDiyTabSort === 2" :class="$isMobile() ? 'flex-warp' : 'flex-flex-start'">
            <el-button-group>
              <el-button :type="currDateType === item.id ? 'success' : '' " v-for="(item,index) in buttonListForDateType" :key="index" 
              @click="changeDateType(item)">{{ item.label }}</el-button>
            </el-button-group>
            <div class="ml-5">
              <el-date-picker :type="getTypeByCurrDateType" v-model="realTime2"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" :format="getFormatByCurrDateType" :value-format="getFormatByCurrDateType" 
                  :picker-options="dialogPickerOptions" @change="dateChange" :clearable="false" :editable="false"></el-date-picker>
            </div>
          </div>
          <div v-show="currDiyTabSort === 3">
            <el-date-picker type="date" v-model="realTime3"  :placeholder="$t('GhAKuSTe_SJNWQSvv_OXvUu')" format="yyyy-MM-dd" value-format="yyyy-MM-dd" 
                  :picker-options="dialogPickerOptions" @change="dateChange" :clearable="false" :editable="false"></el-date-picker>
          </div>
          
        </div>
      </div>

      <no-data v-if="isNoData" class="center-pos"></no-data>

      <div class="plan-details-charts-box mt-20 h-100">
        
        <div class="plan-details-charts-item" v-show="currDiyTabSort === 1 && showCharts" >
          <div id="chart_1" class="plan-details-charts-item-chart-box"  ref="chartContainer_1"></div>
          <!-- 自定义echart legend组件 sss-->
          <diy-chart-legend :legendList="chartsFieldList_1" @legendItemClick="legendItemClickFn1" v-show="!isNoData"></diy-chart-legend>
           <!-- 自定义echart legend组件 eee-->           
        </div>
        

        <div class="plan-details-charts-item" v-show="currDiyTabSort === 2 && showCharts">
          <div id="chart_2" class="plan-details-charts-item-chart-box"  ref="chartContainer_2"></div>
          <!-- 自定义echart legend组件 sss-->
          <diy-chart-legend :legendList="chartsFieldList_2" @legendItemClick="legendItemClickFn2" v-show="!isNoData"></diy-chart-legend>
           <!-- 自定义echart legend组件 eee-->
        </div>

        <div class="plan-details-charts-item" v-show="currDiyTabSort === 3 && showCharts">
          <div id="chart_3" class="plan-details-charts-item-chart-box"  ref="chartContainer_3"></div>
          <!-- 自定义echart legend组件 sss-->
          <diy-chart-legend :legendList="chartsFieldList_3" @legendItemClick="legendItemClickFn3" v-show="!isNoData"></diy-chart-legend>
           <!-- 自定义echart legend组件 eee-->
           <div class="plan-details-charts-item-chart-3-box  base-box-style animate-scale" v-show="!$isMobile()">
              <!--nordpool sss  -->
              <div v-if="pricingCategory.source == 'nordpool'">
                <p>
                  <b>数据来源:</b> <span>{{ pricingCategory.source }}</span>
                </p>
                <p>
                  <b>{{ $t('country_n_ser') }}:</b> <span>{{ pricingCategory.region }}</span>
                </p>
                <p>
                  <b>地区:</b> <span>{{ pricingCategory.region_abbreviation }}</span>
                </p>

              </div>
              <!--nordpool eee  -->

              <!--octopus sss  -->
              <div v-else-if="pricingCategory.source == 'octopus'">
                <p>
                  <b>电价数据来源:</b> <span>{{ pricingCategory.source }}</span>
                </p>
                <p>
                  <b>电价区域:</b> <span>{{ pricingCategory.region }}</span>
                </p>
                <p>
                  <b>取电电价:</b> <span>{{ pricingCategory.package_charge_rate }}</span>
                </p>
                <p>
                  <b>馈电电价:</b> <span>{{ pricingCategory.package_discharge_rate }}</span>
                </p>
               
              </div>
              <!--octopus eee  -->
              <!--custom sss  -->
              <div v-else>
                <p>
                  <b>数据来源:</b> <span>自定义</span>
                </p>
              </div>
              <!--custom eee  -->
           </div>
        </div>

      </div>
    </div>

    <!-- 创建计划弹层sss -->
    <el-dialog :title="'' " :visible.sync="dialogFormVisible"
                    ref="dialogFormDOM"
                    :modal="true"
                     width="50%"
                    :append-to-body="true"
                    :modal-append-to-body="true"
                    @closed="closedDialog"
                    :fullscreen="$isMobile()"
                    @open="openDialog"
                    :destroy-on-close="isCreatedFinished"
                    :close-on-click-modal="false">
                    <div slot="title" class="fs-18 text-c mt-15"><b>修改调度计划</b></div>
                    <step-index @finished="createdFinished" ref="stepIndexDOM" :key="stepIndexDOMKey" :plantId="parentParam.plantId"></step-index>
     
    </el-dialog>
    <!-- 创建计划弹层eee -->

  </div>
</template>

<script>

  import {planDetailsMinxins} from '@/views/intelligent/minxins/planDetailsMinxins'
  export default {
    name:"PlanDetails",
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
    height: 84vh;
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
    min-height: 500px;
    // border: 1px solid #000;
    height: calc(100% - 80px);
    position: relative;
    .plan-details-charts-item-chart-box{
      width: 100%;
      min-height: 500px;
      height: calc(100% - 80px - 30px);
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


</style>