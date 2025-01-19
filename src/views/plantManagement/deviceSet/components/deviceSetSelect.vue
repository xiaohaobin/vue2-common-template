<template>  
 
    <div class="radio-item" v-if="registerConfig && mustRadio && !registerConfigItem.hide">
      <el-row class="w-100">
        <el-col :span="registerConfigItem.radioSpan || radioLabelColSpan2">
          <el-form-item class="radio-form-item" label="">
            <el-radio v-model="val" :label="registerConfigItem.formField" @change="handleChange" :title="getLabelByI18n(registerConfigItem)">{{ getLabelByI18n(registerConfigItem) }}
                <el-tooltip popper-class="diy-my-popper"  class="item" effect="light" :content="getNoticeByI18n(registerConfigItem)" placement="bottom-start" 
                  v-if="typeof registerConfigItem.notice == 'string'">
                  <a class="diy-echart-legend-item-notice"><svg class="iconpark-icon el-tooltip-normal-icon"><use href="#xinxizhushi"></use></svg></a>
                </el-tooltip>
            </el-radio>
          </el-form-item>
        </el-col>
        <el-col :span="registerConfigItem.span || formItemColSpan">
          <el-form-item :prop="registerConfigItem.internalFormField || registerConfigItem.formField" label="">
            <el-select v-model="formValue" :placeholder="getPlaceholderByI18n(registerConfigItem)" :disabled="val != registerConfigItem.formField" style="width:93%"
            @change="formValueChange"
            :id="getMD5Id(registerConfigItem.formField)" >
                <el-option v-for="(item, index) in optionList" :key="index" :label="getLabelByI18n(item)" :value="item.value" :title="getLabelByI18n(item)"
                  :disabled="item.disabled"></el-option>
              </el-select>
          </el-form-item>
        </el-col>

        <slot></slot>
      </el-row>
    </div>

    <el-col :span="registerConfigItem.span || formItemColSpan" v-else-if="registerConfig && !mustRadio && !registerConfigItem.hide">
      <el-form-item :prop="registerConfigItem.internalFormField || registerConfigItem.formField" label="">
        <el-select v-model="formValue" :placeholder="getPlaceholderByI18n(registerConfigItem)"  :disabled="val != registerConfigItem.formField" style="width:93%"
        @change="formValueChange"
        :id="getMD5Id(registerConfigItem.formField)" >
            <el-option v-for="(item, index) in optionList" :key="index" :label="getLabelByI18n(item)" :value="item.value" :title="getLabelByI18n(item)"
              :disabled="item.disabled"></el-option>
          </el-select>
      </el-form-item>
    </el-col>
  
</template>

<script>
import { mixins  } from '../form/form-mixins'
import {formComponentsMixins} from '@/views/plantManagement/deviceSet/components/formComponentsMixins'

  export default {
    name:"deviceSetSelect",
    mixins:[mixins,formComponentsMixins],
    data(){
      return{       
        optionList:[]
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
      bigType:{//大分类，目前有通用设置（normalSetting），高级设置（advancedSetting），默认通用设置
        type:[String,Number],
        default:'normalSetting'
      },     
    }, 
    // computed:{},   
    watch:{
     
    },
    created(){
      if(this.registerConfig){
        if(this.bigType == 'normalSetting'){
          this.optionList = this.normalOptions[this.registerConfig.optionsVar]
        }else if(this.bigType == 'advancedSetting'){
          this.optionList = this.advancedOptions[this.registerConfig.optionsVar]
        }

        // 设定默认值
        if(this.registerConfig.defaultValue !== undefined) {
          this.formValue = this.registerConfig.defaultValue;
          this.formValueChange();
        }
      }
      
    },
    mounted(){},
    methods:{
     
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