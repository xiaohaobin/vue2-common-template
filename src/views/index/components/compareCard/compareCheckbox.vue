<template>
  <div class="radio-container">
    <div class="radio-box mb-10" v-for="(item, index) in nodeMap" :key="index" :style="{ background: getLightColor(item.color, 0.04) }">
      <div class="radio-label">{{ item.label }}（{{ item.alias }}）</div>
      <div class="radio-list">
        <el-checkbox
          v-for="(el, elIndex) in item.list"
          v-model="el.selected"
          :key="el.value + elIndex"
          :label="el.value"
          :disabled="el?.disabled"
          @change="changeNode(el, item)"
        >
          <div class="checkbox-box">
            <span
              class="checked-item mr-5"
              :style="{ backgroundColor: item.color, borderColor: item.color, opacity: 1 }"
              v-show="el.selected"
            >
              <svg class="iconpark-icon" :style="{ color: item.color }">
                <use href="#tishi-chenggong"></use>
              </svg>
            </span>
            <span class="checked-item mr-5" v-show="!el.selected"></span>
            <span class="label">{{ el.label }}</span>
          </div>
        </el-checkbox>
      </div>
    </div>
  </div>
</template>

<script>
  import overviewMixin from '@/views/index/components/mixins/overviewMixin.js'

  export default {
    name: 'compareCheckbox',
    mixins: [overviewMixin],
    props: {
      checkedList: {
        type: Array,
        default: () => [],
      },
    },
    mounted(){
    },
    data() {
      return {
        // checkedList的映射
        nodeMap: [],
      }
    },
    watch: {
      checkedList: {
        handler(newVal) {
          this.nodeMap = newVal
        },
        deep: true,
      },
    },
    methods: {
      // 每次改变节点，都返回选中的节点
      changeNode(el, parent) {
        const node = {
          type: parent.type,
          sn: parent.sn ? parent.sn : parent.id,
          paramType: parent.paramType,
          alias: parent.alias,
          self: el,
        }
        this.$emit('changeRadio', node)
      },
      // 删除选中设备
      removeNode(val) {
        this.nodeMap = this.nodeMap.filter((i) => i.sn !== val)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .radio-container {
    width: 100%;
    height: 100%;
    .radio-box {
      width: 100%;
      padding: 12px 24px;
      border-radius: 6px;
      box-sizing: border-box;
      border: 1px solid rgba(0, 0, 0, 0.1);
      .radio-label {
        width: 100%;
        margin-bottom: 10px;
        font-size: 16px;
        font-weight: bold;
        color: rgba(0, 0, 0, 0.7);
      }
      .radio-list {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        gap: 10px 10px;
        ::v-deep .el-checkbox {
          width: calc(100% / 10);
          .el-checkbox__input {
            display: none;
          }
          .checkbox-box {
            display: flex;
            align-items: center;
            .checked-item {
              display: flex;
              align-items: center;
              width: 16px;
              height: 16px;
              line-height: 16px;
              border-radius: 2px;
              opacity: 0.4;
              box-sizing: border-box;
              border: 1px solid #777b75;
            }
            .label {
              font-size: 12px;
              color: rgba(0, 0, 0, 0.7);
            }
          }
        }
      }
    }
  }
</style>
