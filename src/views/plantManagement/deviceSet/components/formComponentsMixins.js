/**
 * 下拉框，数字输入框公用组件基础配置
 * */ 
export const formComponentsMixins = {
    data(){
        return {
          registerConfigItem:this.registerConfig,
          val: this.value,
          formValue:this.formDefault,//表单默认值
        }
    },
    watch:{
      value(newValue,oldVal) {
        this.val = newValue;
      },
      formDefault(newValue,oldVal){
        if(typeof newValue == 'undefined'){
          this.formValue = undefined;
        }else{
          this.formValue = Number(newValue);
        }
        
      }
    },
    model: {
      prop: 'value',        // 指定 v-model 要绑定的参数叫什么名字，来自于 props 中定义的参数
      event: 'change',    // 指定要触发的事件名字，将被用于 $emit
    }, 
    props:{
      value:{//寄存器关键key radio 双向数据绑定
        type: [String, Number, Boolean],
        default: null
      },      
      formDefault:{//表单的主要值
        type:[String,Number],
        default:undefined
      },
      registerConfig:{//主要寄存器配置
        type:Object,
        default(){
          return null
        }
      },
      mustRadio:{//需要寄存器开关radio
        type: Boolean,
        default: true
      },
      disabled:{//需要寄存器开关radio
        type: Boolean,
        default: false
      },
    }, 
    computed:{},  
    created() {
    
    },
    mounted() {},
    methods: {
      formValueChange(){//有内部字段的用自身内部字段（复合组件情况用）
        this.$emit('valueChange', {value:this.formValue, formField:this.registerConfigItem.internalFormField || this.registerConfigItem.formField});
      },
      handleChange(value) {
        this.$emit('change', value);
      },
      toI18n(item,prop){
        if(prop == 'langKey'){//针对 label 字段的国际化
          // this.$t()
          return item.langKey ? this.$t(item.langKey) : item.label
        }
        else if(prop == 'noticeLangKey'){//针对 notice字段的国际化
          return item.noticeLangKey ? this.$t(item.noticeLangKey) : item.notice
        }
      },
      getDis(){
       let b = this.val != this.registerConfigItem.formField;
       if(!b) return this.disabled;
       return b;
      },
    },
}