
import i18n from '@/i18n'
// import Cookies from 'js-cookie'
// const lang = Cookies.get('language') || 'cn'

const state = () => ({
  i18nLocal: i18n.locale,//默认中文
  i18nOption: i18n.messages[i18n.locale],
  languageConfig: [
    {
      "key": "cn",
      "code": "cn"
    },
    {
      "key": "hk",
      "code": "hk"
    },
    {
      "key": "en",
      "code": "en"
    },
    {
      "key": "it",
      "code": "it"
    },
    {
      "key": "pl",
      "code": "pl"
    },
    {
      "key": "pt",
      "code": "pt"
    },
    {
      "key": "gm",
      "code": "gm"
    },
    {
      "key": "jk",
      "code": "jk"
    },
    {
      "key": "fr",
      "code": "fr"
    },
    {
      "key": "ja",
      "code": "ja"
    },
    {
      "key": "ho",
      "code": "ho"
    },
    {
      "key": "tk",
      "code": "tk"
    },
    {
      "key": "gk",
      "code": "gk"
    },
    {
      "key": "sp",
      "code": "sp"
    },
    {
      "key": "vn",
      "code": "vn"
    },
    {
      "key": "kr",
      "code": "kr"
    },
    {
      "key": "th",
      "code": "th"
    },
    {
      "key": "lmny",
      "code": "lmny"
    }
  ],
  deviceStatusList: [
    // { txt: i18n.messages[i18n.locale].utils.online, status: 1, color: '#50941C', className: 'base-status-online' },
    { txt: '在线', status: 1, color: '#50941C', className: 'base-status-online' },
    { txt: i18n.t('offline_n_ser'), status: -1, color: 'rgba(0, 0, 0, 0.55)', className: 'base-status-outline' },
    { txt: '故障', status: 3, color: '#ff6700', className: 'base-status-fault' },
  ],
  localI18nData: {}
})
const getters = {
  //判断设备状态
  getDevStatusHtml: (state) => (n) => {
    if (typeof n == "number") {
      let html = "";
      for (let i = 0; i < state.deviceStatusList.length; i++) {
        if (state.deviceStatusList[i].status === n) {
          html = "<span style='color:" + state.deviceStatusList[i].color + "'>" + state.deviceStatusList[i].txt + "</span>";
        }
      }
      return html;
    }

    return n;
  },
  //判断设备item
  getDevStatusItem: (state) => (n) => {
    if (typeof n == "number") {
      let list = state.deviceStatusList.filter((item, index) => {
        return item.status === n
      });
      return list[0] || {};
    }

    return {};
  },
  //获取设备状态列表
  getDeviceStatusList(state) {
    return state.deviceStatusList;
  },
  /**
   * @param {String} key 国际化标识 key
  */
  getLanguageConfig: (state) => (key) => {
    const LanguageConfig = state.languageConfig;
    if (key) {
      let languageItem = 0;
      LanguageConfig.forEach((item, i) => {
        if (item.key == key) languageItem = item;
      });
      return languageItem;
    }
    return LanguageConfig
  },
  getLangOption(state) {
    return state.i18nOption;
  },
  //获取语言code
  getLanguageCode(state) {
    const LanguageConfig = state.languageConfig;
    let language = 0;
    LanguageConfig.forEach((item, i) => {
      if (item.key == i18n.locale) language = item.code;
    });
    return language;
  },
  //获取国际化词条
  getLocalI18nData: (state) => {
    return state.localI18nData
  }
}
const mutations = {
  //设置语言，以及修改其他带有国际化字段的变量
  setLangOption(state, key) {
    //更新全局变量
    state.i18nOption = i18n.messages[key];
    state.i18nLocal = key;
    state.deviceStatusList = [
      { txt: '在线', status: 1, color: '#0EC439' },
      { txt: '离线', status: 0, color: '#888888' },
      { txt: '故障', status: 2, color: '#e43e43' }
    ];
  },
  //设置国际化词条
  setLocalI18nData(state, data) {
    state.localI18nData = data
  }
}
const actions = {
  /**
    *  // 异步设置语言环境
    // 参数列表：{commit, state}
    // state指的是state数据
    // commit调用mutations的方法
    // key就是调用此方法时要传的参数
    */
  setLang({ commit, state }, key) {
    // 调用mutaions里面的方法
    commit("setLangOption", key);
  },
  // 异步设置国际化词条
  setI18nData({ commit, state }, data) {
    commit("setLocalI18nData", data);
  }
}
export default { state, getters, mutations, actions }
