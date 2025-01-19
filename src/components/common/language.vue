<template>
  <div>
    <el-dropdown @command="handleCommand">
      <el-link :underline="false" :title="$t('切换语言')">
        <svg class="iconpark-icon base-header-svg-icon-color"><use href="#yuyan"></use></svg>
      </el-link>
      <el-dropdown-menu slot="dropdown">
        <el-dropdown-item v-for="(val, key) in i18nMessages" :key="key" :command="key" :class="key == $i18n.locale ? 'active' : ''">
          {{ val._lang }}
        </el-dropdown-item>
      </el-dropdown-menu>
    </el-dropdown>
    <!-- <el-select v-model="$i18n.locale"  @change="selectChange" style="width: 100px;">
      <el-option v-for="(val, key) in i18nMessages" :key="key" :label="val._lang" :value="key" ></el-option>
    </el-select> -->
  </div>
</template>

<script>
  import Cookies from 'js-cookie'
  import { messages } from '@/i18n'
  import { getAllI18n } from '@/api/lang'

  export default {
    name: 'language',
    data() {
      return {
        i18nMessages: messages,
        languageConfig: this.$store.getters['language/getLanguageConfig'](),
        i18nData: [
          { key: 'cn', value: 'zh' },
          { key: 'hk', value: 'zh_TW' },
          { key: 'en', value: 'en' },
          { key: 'it', value: 'it' },
          { key: 'pl', value: 'pl' },
          { key: 'pt', value: 'pt' },
          { key: 'gm', value: 'de' },
          { key: 'jk', value: 'cs' },
          { key: 'fr', value: 'fr' },
          { key: 'ja', value: 'ja' },
          { key: 'ho', value: 'nl' },
          { key: 'tk', value: 'tr' },
          { key: 'gk', value: 'el' },
          { key: 'sp', value: 'es' },
          { key: 'vn', value: 'vi' },
          { key: 'kr', value: 'ko' },
          { key: 'th', value: 'th' },
          { key: 'lmny', value: 'ro' },
        ],
      }
    },
    created() {
      //获取语言环境
      // this.getLanguage();
      // this.$request({
      //     data:this.$com.resetDataType({}),
      //     url:'/json/channel_device.json',
      //     method:"get"
      //   }).then(res => {
      //   }, err => {
      //     console.log(err)
      //   });
    },
    props: {},
    watch: {
      // "$i18n.locale": function () {
      //     console.log("切换语言了...")
      //      this.$refs['ruleForm'].fields.forEach(item => {
      //          if(item.validateState === 'error'){
      //              this.$refs['ruleForm'].validateField(item.prop)
      //          }
      //      })
      // }
    },
    mounted() {},
    methods: {
      handleCommand(command) {
        this.$i18n.locale = command
        Cookies.set('language', this.$i18n.locale)
        // this.setLanguage(command)
        this.$store.dispatch('language/setLang', this.$i18n.locale) //异步操作
      },
      selectChange() {
        Cookies.set('language', this.$i18n.locale)
        console.log('switch lang', this.$i18n.locale)

        //修改全局缓存
        // this.$store.dispatch('setLang',this.$i18n.locale);//异步操作
        this.$store.dispatch('language/setLang', this.$i18n.locale) //异步操作
        //同步操作
        // this.$store.commit(
        //   'setLangOption',
        //   this.$i18n.locale
        // );
        // this.$nextTick(() => {
        //   location.reload()
        // })

        //设置语言环境
        // this.setLanguage();
        // if(this.$route.name != "login"){
        //   this.$route.name != Cookies.get('subNavName') && this.$router.replace({ name: Cookies.get('subNavName')})
        // }

        //清除el-form表单中对应的错误提示el-form-item__error
      },
      //获取语言环境
      getLanguage() {
        this.$request({
          data: this.$com.resetDataType({}),
          url: 'system_language.json',
          // url:'/json/channel_device.json',
          method: 'get',
        }).then(
          (res) => {
            if (res.result === 0) {
              let item = this.getObjByLangConfig(res.language)
              this.$i18n.locale = item.key
              Cookies.set('language', this.$i18n.locale)
            }
          },
          (err) => {
            console.log(err)
          }
        )
      },
      //设置语言环境
      async setLanguage(command) {
        const lang = this.i18nData.find((v) => v.key === command).value
        try {
          const res = await getAllI18n(lang)
          if (res.code === 200) {
            // window.location.reload()
          }
        } catch (error) {
          console.warn(error)
        }
      },
      //根据语言环境key或者code返回对应
      getObjByLangConfig(str) {
        let prop = typeof str == 'string' ? 'key' : 'code'
        let item = null
        for (let i = 0; i < this.languageConfig.length; i++) {
          if (this.languageConfig[i][prop] == str) {
            item = this.languageConfig[i]
          }
        }
        return item
      },
    },
  }
</script>

<style scoped lang="scss">
  .el-dropdown-menu__item {
    &.active {
      // background-color: $base-color-default;
      color: $--color-primary-light-2;
      // background-color: $--color-primary-light-9;
      font-weight: bold;
    }
  }
</style>
