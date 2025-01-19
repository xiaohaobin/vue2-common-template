<template>
  <div class="top-bar-container" :class="{ 'bg-transparent': isShow }">
    <div
      class="vab-main vab-main-horizontal-nav"
      :class="{ 'bg-transparent': isShow }"
    >
      <el-row>
        <!-- <el-col :lg="5" :md="5" :sm="5" :xl="5" :xs="5"> -->
        <el-col :lg="8" :md="7" :sm="7" :xl="7" :xs="7">
          <div class="flex-wrap">
            <vab-logo />
            <!-- <vab-header-plant  style="width: 27.6%;margin-top: 12px;"/> -->
          </div>
        </el-col>
        <el-col :lg="11" :md="12" :sm="12" :xl="12" :xs="12">
          <el-menu
            :active-text-color="variables['menu-color-active']"
            :background-color="variables['menu-background']"
            :default-active="activeMenu"
            :text-color="variables['menu-color']"
            menu-trigger="hover"
            mode="horizontal"
            :class="{ 'bg-transparent': isShow }"
          >
            <template v-for="route in routes">
              <vab-side-bar-item
                v-if="!route.hidden"
                :key="route.path"
                :full-path="route.path"
                :item="route"
              />
            </template>
          </el-menu>
        </el-col>
        <el-col :lg="5" :md="5" :sm="5" :xl="5" :xs="5">
          <div class="right-panel">
            <!-- <vab-error-log /> -->
            <!-- <vab-full-screen-bar @refresh="refreshRoute" /> -->
            <vab-theme-bar class="hidden-md-and-down vab-theme-bar-md-show" />
            <!-- <vab-icon
              :icon="['fas', 'redo']"
              :pulse="pulse"
              title="重载路由?"
              @click="refreshRoute"
            /> -->

            <el-link
              :underline="false"
              :title="$t('HFqrbNyV_VHAfzZum_RAyFn')"
              class="ml-10"
              @click="$functionNotOpenNotice"
            >
              <svg class="iconpark-icon base-header-svg-icon-color">
                <use href="#tongzhi"></use>
              </svg>
            </el-link>
            <el-link
              :underline="false"
              :title="$t('gUujNfhM_nSHbNMwD_scYYy')"
              class="ml-10"
              @click="$functionNotOpenNotice"
            >
              <svg class="iconpark-icon base-header-svg-icon-color">
                <use href="#gengduo-1"></use>
              </svg>
            </el-link>
            <vab-language />
            <vab-avatar />
          </div>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script>
  import variables from '@/styles/variables.scss'
  import { mapGetters } from 'vuex'

  export default {
    name: 'VabTopBar',
    data() {
      return {
        pulse: false,
        menuTrigger: 'hover',
        isShow: true,
        currentType: 0,
        currentPath: '/index',
      }
    },
    computed: {
      ...mapGetters({
        routes: 'routes/routes',
        visitedRoutes: 'tabsBar/visitedRoutes',
      }),
      activeMenu() {
        const route = this.$route
        const { meta, path } = route
        if (meta.activeMenu) {
          return meta.activeMenu
        }
        return path
      },
      variables() {
        return variables
      },
    },
    watch: {
      '$route.path': {
        handler(toPath, fromPath) {
          this.currentPath = toPath
          if (toPath === '/index') {
            this.isShow = true
          } else {
            this.isShow = false
          }
        },
        deep: true,
        immediate: true,
      },
    },
    mounted() {
      this.$baseEventBus.$on('handleCardType', (value, isThree) => {
        this.isShow = isThree
        this.currentType = value
      })
    },
    beforeDestroy() {
      this.$baseEventBus.$off('handleCardType')
      clearTimeout(this.timeOutID)
    },
    methods: {
      async refreshRoute() {
        this.$baseEventBus.$emit('reload-router-view')
        this.pulse = true
        this.timeOutID = setTimeout(() => {
          this.pulse = false
        }, 1000)
      },
      //菜单鼠标移入/出事件
      handlerMouse(value) {
        if (this.currentPath === '/index') {
          this.isShow = this.currentType === 0 ? value : false
        } else {
          this.isShow = false
        }
      },
    },
  }
</script>
<style lang="scss" scoped>
  .top-bar-container {
    display: flex;
    align-items: center;
    justify-items: flex-end;
    height: $base-top-bar-height;
    background: $base-menu-background;
    border-bottom: 1px solid rgba(0, 0, 0, 0.08);

    .vab-main {
      background: $base-menu-background;

      ::v-deep {
        .el-menu {
          &.el-menu--horizontal {
            display: flex;
            align-items: center;
            justify-content: center;
            height: $base-top-bar-height;
            border-bottom: 0 solid transparent !important;

            .el-menu-item,
            .el-submenu__title {
              padding: 0 15px;
              font-size: 16px;
            }

            @media only screen and (max-width: 767px) {
              .el-menu-item,
              .el-submenu__title {
                padding: 0 8px;
              }

              li:nth-child(4),
              li:nth-child(5) {
                display: none !important;
              }
            }

            > .el-menu-item {
              height: $base-top-bar-height;
              line-height: $base-top-bar-height;
            }

            > .el-submenu {
              .el-submenu__title {
                height: $base-top-bar-height;
                line-height: $base-top-bar-height;
              }
            }
          }

          svg {
            width: 1rem;
            margin-right: 3px;
          }
          // 子集菜单样式设置
          &--horizontal {
            .el-menu {
              .el-menu-item,
              .el-submenu__title {
                height: $base-menu-item-height;
                line-height: $base-menu-item-height;
              }
            }

            .el-submenu,
            .el-menu-item {
              &.is-active {
                // background-color: $base-color-blue !important;
                // background-color: $base-menu-background-active !important;
                border-bottom: 0px solid transparent !important;
                border-bottom: 3px solid transparent !important;
                font-weight: 700 !important;

                .el-submenu__title {
                  border-bottom: 3px solid $base-color-blue !important;
                  position: relative;
                  top: 2px;
                }
              }
            }
            .el-menu--popup-bottom-start {
              background-color: $base-sub-menu-background !important;
              .el-menu-item {
                background-color: $base-sub-menu-background !important;
                box-sizing: border-box;
                margin: 7px 10px;
                line-height: inherit;
                height: auto;
                padding: 10px;
                border-radius: 5px;
                &.is-active {
                  background-color: $base-sub-menu-background-active !important;
                }
                &:hover {
                  background-color: $base-sub-menu-background-active !important;
                  font-weight: 700 !important;
                  opacity: 0.8;
                }
              }
            }

            .el-submenu {
              .el-menu-item {
                font-weight: normal;
              }
            }

            > .el-menu-item {
              .el-tag {
                margin-top: calc(#{$base-top-bar-height} / 2 - 7.5px);
                margin-left: 5px;
              }

              @media only screen and (max-width: 1199px) {
                .el-tag {
                  display: none;
                }
              }

              &.is-active {
                background-color: transparent !important;
                border-bottom: 3px solid $base-color-blue !important;
                font-weight: 600;
                position: relative;
                top: 1px;
              }
            }
          }
        }
      }
    }

    .right-panel {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      height: $base-top-bar-height;

      ::v-deep {
        .user-name {
          color: rgba($base-color-white, 0.9);
        }

        .user-name + i {
          color: rgba($base-color-white, 0.9);
        }

        svg {
          width: 1em;
          height: 1em;
          margin-right: 15px;
          font-size: $base-font-size-big;
          color: rgba($base-color-white, 0.9);
          cursor: pointer;
          fill: rgba($base-color-white, 0.9);
        }

        button {
          svg {
            margin-right: 0;
            color: rgba($base-color-white, 0.9);
            cursor: pointer;
            fill: rgba($base-color-white, 0.9);
          }
        }

        .el-badge {
          margin-right: 15px;
        }
      }
    }
  }
</style>
