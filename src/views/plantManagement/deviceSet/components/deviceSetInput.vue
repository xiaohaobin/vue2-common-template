<template>
  <div class="radio-item" v-if="registerConfig && mustRadio && !registerConfigItem.hide">
    <el-row class="w-100">
      <el-col :span="registerConfigItem.radioSpan || radioLabelColSpan2">
        <el-form-item class="radio-form-item" label="">
          <el-radio v-model="val" :label="registerConfigItem.formField" @change="handleChange" :title="getLabelByI18n(registerConfigItem)">{{ getLabelByI18n(registerConfigItem) }}
              <el-tooltip popper-class="diy-my-popper"  class="item" effect="light" 
              :content="getNoticeByI18n(registerConfigItem)" 
              placement="bottom-start" 
                v-if="typeof registerConfigItem.notice == 'string'">
                <a class="diy-echart-legend-item-notice"><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
              </el-tooltip>
          </el-radio>
        </el-form-item>
      </el-col>
      <el-col :span="registerConfigItem.span || formItemColSpan">
        <div class="w-100 flex-flex-start">
          <el-form-item :prop="registerConfigItem.internalFormField || registerConfigItem.formField" label="">
            <el-input-number v-model="formValue" 
            :min="getNumberInputMin(registerConfigItem)" 
            :max="getNumberInputMax(registerConfigItem)" 
            :controls="false" 
            :step="registerConfigItem.step"
            :precision="getPrecision(registerConfigItem)" 
            :name="getMD5Id(registerConfigItem.formField)"
            :id="getMD5Id(registerConfigItem.formField)"
            :placeholder="getPlaceholderByI18n(registerConfigItem)"
            style="width:100%"
            @change="formValueChange"
            :disabled="getDis()"></el-input-number>
            <span class="time-form-label-unit">{{ registerConfigItem.unit }}</span>
          </el-form-item>
          <span class="time-form-label">{{ getInputRangerText( registerConfigItem ,true) }}</span>
        </div>
      </el-col>

      <slot></slot>
    </el-row>
  </div>

  <el-col :span="registerConfigItem.span || formItemColSpan" v-else-if="registerConfig && !mustRadio && !registerConfigItem.hide">
    <div class="w-100 flex-flex-start">
      <el-form-item :prop="registerConfigItem.internalFormField || registerConfigItem.formField" label="">
        <el-input-number v-model="formValue" 
        :min="getNumberInputMin(registerConfigItem)" 
        :max="getNumberInputMax(registerConfigItem)" 
        :controls="false" 
        :step="registerConfigItem.step"
        :precision="getPrecision(registerConfigItem)" 
        :name="getMD5Id(registerConfigItem.formField)"
        :id="getMD5Id(registerConfigItem.formField)"
        :placeholder="getPlaceholderByI18n(registerConfigItem)"
        style="width:100%"
        @change="formValueChange"
        :disabled="getDis()"></el-input-number>
        <span class="time-form-label-unit">{{ registerConfigItem.unit }}</span>
      </el-form-item>
      <span class="time-form-label">{{ getInputRangerText( registerConfigItem,true ) }}</span>
    </div>
  </el-col>
</template>

<script>
import { mixins  } from '../form/form-mixins'
import {formComponentsMixins} from '@/views/plantManagement/deviceSet/components/formComponentsMixins'

  export default {
    name:"deviceSetInput",
    mixins:[mixins, formComponentsMixins],
    data(){
      return{
        
      }
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数    
    props:{
      
    }, 
    // computed:{},   
    watch:{
      
    },
    created(){
      if(this.registerConfig){
         // 设定默认值
        if(this.registerConfig.defaultValue !== undefined) {
          this.formValue = this.registerConfig.defaultValue;
          this.formValueChange();
        }
      }
     
    },
    mounted(){},
    methods:{
      //获取精度
      getPrecision(registerConfigItem){
        let precisionList = [
          {precision:1, magnification:0.1},
          {precision:2, magnification:0.01},
          {precision:3, magnification:0.001},
        ];
        if(registerConfigItem.precision === undefined){
          if(registerConfigItem.magnification === undefined || registerConfigItem.magnification === 1){//取整数
            return 0;
          }else{
            let list = precisionList.filter((item)=>{
              return item.magnification == registerConfigItem.magnification;
            });
            return list[0]?.precision || 1;
          }
        }else{
          return registerConfigItem.precision
        }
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
@import '../form/style.scss';
</style>