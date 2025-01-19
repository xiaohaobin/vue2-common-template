<template>
  <div>
     <!--  添加采集器 sss-->
     <el-dialog :title="$t('auth_add_datalog_n_ser')" :visible.sync="dialogFormVisible"
        :modal="true"
        :append-to-body="true"
        :modal-append-to-body="true"
        width="50%"
        :close-on-click-modal="false">
          <div class="flex-center">
            <el-form :model="form" :rules="rules" size="small" label-width="auto" ref="addDataLogForm" >
              <el-form-item :label="$t('datalog_sn_n_ser')" prop="datalogSn">
                <el-input v-model="form.datalogSn" autocomplete="off" style="width: 100%;"></el-input>
              </el-form-item>

              <el-form-item :label="$t('inv_belongs_plant_n_ser')" prop="plantId" >
                <el-select v-model="form.plantId"  style="width: 100%;" filterable>
                  <el-option v-for="(val, key) in plantList" :key="key" :label="val.plantName" :value="val.id" ></el-option>
                </el-select>
              </el-form-item>

              <el-form-item :label="$t('verification_code_n_ser')" prop="validCode">
                <el-input v-model="form.validCode" autocomplete="off" style="width: 100%;"></el-input>
              </el-form-item>
              
            </el-form>
          </div>
          
          <div slot="footer" class="dialog-footer">
            <el-button @click="closeDatalogSn">{{ $t('cancel') }}</el-button>
            <el-button type="primary" @click="submitAddDataLog">{{ $t('determine_n_ser') }}</el-button>
          </div>
        </el-dialog>
        <!--  添加采集器 eee-->
  </div>
</template>

<script>
  import {addDatalog} from '@/api/datalog'
  import {getPlantBasicList} from '@/api/plant'

  export default {
    name:"addOrEditDatalog",
    data(){
      const _this = this;
      var validatorFn = (rule, value, callback) => {
        if (!value && value !== 0) {
          return callback( new Error( _this.$t('common.notNull')) );
        }else{
          var numAndLetter = /^[0-9a-zA-Z]{2,30}$/;
          if (!numAndLetter.test(value)) {
            return callback( new Error( _this.$t('PLOTOJvy_vASNWRDB_jtqXV') ) );//只能输入2-30位数字和字母
          }
          callback();
        }

      };

      var validatorFn2 = (rule, value, callback) => {
        if (!value && value !== 0) {
          return callback( new Error( _this.$t('common.notNull')) );
        }else{
          var numAndLetter = /^[0-9a-zA-Z]{4,6}$/;
          if (!numAndLetter.test(value)) {
            return callback( new Error( _this.$t('WJSEstlM_hLfPAami_NxntY') ) );//只能输入4-6位数字和字母
          }
          callback();
        }

      };

      return{
        dialogFormVisible:false,
        form:{
          datalogSn:'',
          plantId:this.currPlantId,
          validCode:'',
        },
        rules:{//var numAndLetter = /^[0-9a-zA-Z]{2,20}$/;
          datalogSn:[{
            // required: true,
            // message: '请输入采集器序列号',
            validator: validatorFn,
            trigger: 'blur'
          }],
          plantId:[{
            required: true,
            message: '请选择电站',
            trigger: 'blur'
          }],
          validCode:[{
            // required: true,
            // message: '请输入采集器验证码',
            validator: validatorFn2,
            trigger: 'blur'
          }],
        },
        plantList:[],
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
      currPlantId:{
        type:[Number,String],
        default:undefined
      }
    }, 
    // computed:{},   
    watch:{
      currPlantId(n,o){
        this.$nextTick(()=>{
          this.form.plantId = n;
        })
      }
    },
    async created(){
      await this.initPlantList();
    },
    mounted(){},
    methods:{
      submitAddDataLog() {
        this.$refs['addDataLogForm'].validate(valid => {
          if (!valid) return;
          // TODO 提交表单
          addDatalog(this.form).then(res => {
            this.dialogFormVisible = false;
            // this.getPlantTree(this.form.plantId);
            this.form.datalogSn = '';
            this.form.validCode = '';
          });
        })
      },
       //初始化电站列表
       async initPlantList(){
        this.plantList = await this.$store.getters['common/getPlantList'];
        if(!(this.plantList && this.plantList.length > 0)){
          let res = await getPlantBasicList();
          this.plantList = res.data;         
        }
        this.$emit('initPlantListEvent',this.plantList);
       
      },
      closeDatalogSn() {
        this.dialogFormVisible = false
        this.$refs.addDataLogForm.resetFields()
      },
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss">
</style>