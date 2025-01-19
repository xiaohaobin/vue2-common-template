<!--  -->
<template>
  <div class="index-wrap">
    <!-- 无电站，请创建电站 -->
    <div class="index-box flex-flex-column" v-if="plantList.length === 0">
      <div class="index-item plant-img bg-img-full"></div>
      <div class="index-tip">
        <!-- 暂无电站，请创建电站 -->
        <div class="mb-25 text-c">
          <span>{{ $t('GKwNntQQ_LRWzsmXi_kEqnM') }}</span>
        </div>
        <div class="text-c">
          <el-button type="primary" @click="addPlant" round plain class="diy-plain">
            <span class="fs-16 pl-10 pr-10">
              <em class="el-icon-plus mr-5"></em>
              <!-- 创建电站 -->
              {{ $t('KSzTnkAv_uwCndIFy_SPIuA') }}
            </span>
          </el-button>
        </div>
      </div>
    </div>
    <!-- 电站下无采集器，请添加采集器 -->
    <div class="index-box flex-flex-column" v-if="plantList.length !== 0 && datalogCount === 0">
      <div class="index-item datalogSn-img bg-img-full"></div>
      <div class="index-tip">
        <!-- 电站下无采集器，请添加采集器 -->
        <div class="mb-25 text-c">
          <span>{{ $t('DtLxOEgh_lIrMSUZT_ykQMK') }}</span>
        </div>
        <div class="text-c">
          <el-button type="primary" @click="addDatalogSn" round plain class="diy-plain">
            <span class="fs-16 pl-10 pr-10">
              <em class="el-icon-plus mr-5"></em>
              <!-- 添加采集器 -->
              {{ $t('auth_add_datalog_n_ser') }}
            </span>
          </el-button>
        </div>
      </div>
    </div>
    <!-- 采集器无设备数据上传，请检测采集器和设备连接情况 -->
    <div class="index-box flex-flex-column" v-if="plantList.length !== 0 && datalogCount !== 0 && deviceCount === 0">
      <div class="index-item noData-img bg-img-full"></div>
      <div class="index-tip flex-center">
        <span class="add-tip">{{ $t('pDPmymwG_bciaNcWk_vUiVh') }}</span>
      </div>
    </div>

    <!-- 添加编辑电站弹层sss -->
    <el-dialog
      :title="$t('auth_add_plant')"
      :visible.sync="dialogFormVisible"
      class="base-dialog"
      :modal="true"
      width="95%"
      :append-to-body="true"
      :modal-append-to-body="true"
      :close-on-press-escape="false"
      @close="resetAddOrEditPlantForm"
      :close-on-click-modal="false"
    >
      <add-or-edit-plant
        ref="addOrEditPlantDOM"
        :key="addOrEditPlantKey"
        :plantInfo="currPlantInfo"
        @createOrEditPlantSucc="createOrEditPlantSucc"
      ></add-or-edit-plant>
      <div slot="footer" class="dialog-footer">
        <el-button @click="resetAddOrEditPlantForm">{{ $t('cancel') }}</el-button>
        <el-button type="primary" @click="savePlantInfo">{{ $t('determine_n_ser') }}</el-button>
      </div>
    </el-dialog>
    <!-- 添加编辑电站弹层eee -->

    <!--  添加采集器 sss-->
    
     <add-or-edit-datalog ref="addOrEditDatalogDOM" :currPlantId="currPlantId" ></add-or-edit-datalog>
       
    <!--  添加采集器 eee-->
  </div>
</template>

<script>
  import addOrEditPlant from '@/views/plantManagement/components/addOrEditPlant.vue'

  import addOrEditDatalog from '@/components/common/addOrEditDatalog'

  export default {
    name: 'overviewError',
    components: { addOrEditPlant ,addOrEditDatalog},
    props: {
      plantList: Array,
      datalogCount: Number,
      deviceCount: Number,
      currPlantId: [Number, String],
    },
    data() {
      
      return {
        dialogFormVisible: false,
       
        addOrEditPlantKey: +new Date(),
        currPlantInfo: {},
      }
    },
    computed: {},
    watch: {
    },
    provide() {
      //提供给子组件的参数
      return {
        superParams: this,
      }
    },
    created() {},
    mounted() {},
    methods: {
      // 添加电站
      addPlant() {
        this.dialogFormVisible = true
      },
      // 取消
      resetAddOrEditPlantForm() {
        this.dialogFormVisible = false
        this.$refs.addOrEditPlantDOM.resetForm()
      },
      // 保存电站
      savePlantInfo() {
        this.$refs.addOrEditPlantDOM.submitForm()
      },
      //创建或修改电站成功
      createOrEditPlantSucc(res) {
        if (res.code === 200) {
          this.dialogFormVisible = false
          this.$refs.addOrEditPlantDOM.resetForm()
        }
      },
      // 添加采集器
      addDatalogSn() {
        // this.datalogSnVisible = true
        this.$refs.addOrEditDatalogDOM.dialogFormVisible = true;
      },
     
    },
  }
</script>

<style lang="scss" scoped>
  .index-wrap {
    position: relative;
    width: 100%;
    height: 100%;
    .index-box {
      align-items: center;
      height: 404px;
      padding: 0px;
      position: absolute;
      left: 50%;
      top: 45%;
      transform: translateX(-50%) translateY(-50%);
      .index-item {
        margin-bottom: 16px;
        width: 240px;
        height: 240px;
      }
      .index-tip {
        font-family: Source Han Sans;
        font-size: 18px;
        color: rgba(0, 0, 0, 0.698);
        .add-text {
          color: #50941c;
        }
        .add-icon {
          margin-left: 3px;
          width: 28px;
          height: 28px;
          font-size: 28px;
          color: #50941c;
        }
      }
      .datalogSn-img {
        background-image: url('~@/assets/overview/no-datalogSn-bg.png');
      }
      .noData-img {
        background-image: url('~@/assets/overview/no-data-bg.png');
      }
      .plant-img {
        background-image: url('~@/assets/overview/no-plant-bg.png');
      }
    }
  }
</style>
