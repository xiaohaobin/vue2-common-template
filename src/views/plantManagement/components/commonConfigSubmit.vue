<template>
  <div class="flex-flex-end common-config-submit" :style="{width:comWidth}">
    <el-form :inline="true" :model="form"  size="small" :label-width=" 'auto' ">
      <el-form-item :label="$t('input_password_hint')">
        <el-input v-model="form.password" :placeholder="$t('input_password_hint')" type="password" show-password :id="getMD5Id('common_config_submit_password')"></el-input>
      </el-form-item>
      
      <el-form-item>
        <el-button  @click="onCancel" :id="getMD5Id('common_config_submit_cancel')">{{ $t('cancel') }}</el-button>
        <el-button  @click="onSubmit" :id="getMD5Id('common_config_submit_save')">{{ $t('save') }}</el-button>
        <el-button type="primary" @click="onRead" :id="getMD5Id('common_config_submit_read')">{{ $t('bbbzacFE_vXCCCkCX_lHHKa') }}</el-button>
      </el-form-item>
    </el-form>
    
  </div>
</template>

<script>
  import { mixins  } from '@/views/plantManagement/deviceSet/form/form-mixins'

  export default {
    // name:"",
    mixins:[mixins],
    data(){
      return{
        form:{
          password:undefined
        }
      }
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    inject: ['superParams'],//父组件提供参数
    props:{
      formData:{//父组件传递的表单数据
        type:Object,
        default:function(){
          return {}
        }
      },
      apiUrl:{//请求地址
        type:String,
        default:''
      },
      comWidth:{
        type:String,
        default:'calc('+ (17/24*100) +'% - 1px)'
      }
    }, 
    // computed:{},   
    watch:{},
    created(){},
    mounted(){},
    methods:{
      onCancel(){
        // this.form.password = undefined;
        this.$emit('onCancel', {})
      },
      onSubmit(){
        if(this.superParams.formData && this.superParams.formData.radio === undefined){
          return this.$baseMessage(this.$t('VLuNKfCp_RXzeJvpX_JNdfw'), 'warning');
        }
       
        if(this.form.password == '' || !this.form.password){
          return this.$baseMessage(this.$t('DivjUZfU_JeEFXioQ_UvOpj'), 'warning');
        }
        this.$emit('onSubmit', {})
      },
      onRead(param){
        if(this.form.password == '' || !this.form.password){
          return this.$baseMessage(this.$t('DivjUZfU_JeEFXioQ_UvOpj'), 'warning');
        }
        this.$emit('onRead', param || {})
      }
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss">
.common-config-submit{
  // width: 100%;
  border-top: 1px solid #ddd;
  padding-top: 10px;
  position: absolute;
  z-index: 100;
  right: 0;
  bottom:0;
  background: #fff;
}
</style>