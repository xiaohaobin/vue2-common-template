<template>
  <div class="date-select">
    <div class="date-btn" v-if="btnList.list.every((i) => i.hidden)">
      <template v-for="item in btnList.list">
        <div
          class="date-btn-item"
          v-if="item.hidden"
          :key="item.type"
          :class="currentType == item.type ? 'active' : ''"
          @click="handleBtnChange(item.type)"
        >
          {{ item.label }}
        </div>
      </template>
    </div>
    <div class="date-box flex-center ml-15">
      <el-date-picker
        ref="datePicker"
        v-model="currentTime"
        size="small"
        append-to-body
        :disabled="currentType === 4"
        :format="timeList.find((i) => i.isActive).format"
        :picker-options="pickerOption"
        :clearable="false"
        :type="timeList.find((i) => i.isActive).dateType"
        @input="handleTimeChange"
      />
    </div>
  </div>
</template>

<script>
  export default {
    name: 'diyDatePicker',
    components: {},
    props: {
      btnList: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        currentType: 1,
        timeList: [
          {
            // 时
            value: 1,
            dateType: 'date',
            format: 'yyyy-MM-dd',
            dayjsFormat: 'YYYY-MM-DD',
            isActive: true,
          },
          {
            // 日
            value: 2,
            dateType: 'month',
            format: 'yyyy-MM',
            dayjsFormat: 'YYYY-MM',
            isActive: false,
          },
          {
            // 月
            value: 3,
            dateType: 'year',
            format: 'yyyy',
            dayjsFormat: 'YYYY',
            isActive: false,
          },
          {
            // 年
            value: 4,
            dateType: 'year',
            format: 'yyyy',
            dayjsFormat: 'YYYY',
            isActive: false,
          },
        ],
        currentTime: '',
        pickerOption: {
          disabledDate(time) {
            return time.getTime() > Date.now()
          },
        },
      }
    },
    watch: {
      btnList: {
        handler(newValue, oldValue) {
          if (!newValue) return
          this.currentType = newValue.currentType
          this.timeList.forEach((i) => {
            i.isActive = i.value === newValue.currentType
          })
          this.currentTime = this.handleDefaultTime()
        },
        immediate: true,
      },
    },
    mounted() {
      this.$baseEventBus.$on('onRefresh', (value) => {
        this.currentType = value === 7 ? 2 : 1
        this.handleBtnChange(this.currentType)
      })
    },
    beforeDestroy() {
      this.$baseEventBus.$off('onRefresh')
    },
    methods: {
      // 切换按钮触发
      handleBtnChange(type) {
        // 按钮强制失去焦点
        this.$refs.datePicker.$el.querySelector('input').blur()

        this.currentType = type
        this.timeList.forEach((i) => {
          i.isActive = i.value === type
        })
        this.currentTime = this.handleDefaultTime()
        this.$emit('handleBtnChange', { type: this.currentType, time: this.handleDefaultTime(this.currentTime) })
      },
      // 选择时间触发
      handleTimeChange() {
        this.$emit('handleBtnChange', { type: this.currentType, time: this.handleDefaultTime(this.currentTime) })
      },
      // 设置默认时间
      handleDefaultTime(value) {
        const { dayjsFormat } = this.timeList.find((i) => i.isActive)
        const time = value ? value : new Date()
        return this.$dayjs(time).format(dayjsFormat)
      },
    },
  }
</script>

<style lang="scss" scoped>
  .date-select {
    display: flex;
    .date-btn {
      display: flex;
      padding: 3px;
      gap: 0 5px;
      border-radius: 6px;
      background: #e6e8eb;
      &-item {
        padding: 0px 10px;
        height: 26px;
        line-height: 26px;
        font-size: 12px;
        font-weight: bold;
        color: rgba(0, 0, 0, 0.7);
        border-radius: 4px;
        cursor: pointer;
        box-sizing: border-box;
        &:hover {
          font-weight: bold;
          color: rgba(0, 0, 0, 0.9);
          background: #ffffff;
        }
      }
      .active {
        font-weight: bold;
        color: rgba(0, 0, 0, 0.9);
        background: #ffffff;
      }
    }
    .date-box {
      ::v-deep .el-date-editor {
        width: 150px;
        .el-picker-panel {
          position: absolute;
          z-index: 2;
        }
        .el-input__inner {
          width: 150px;
          font-size: 14px;
          font-weight: bold;
          color: rgba(0, 0, 0, 0.9);
          background-color: transparent;
        }
      }
    }
  }
</style>
