import Vue from 'vue'
import VueI18n from 'vue-i18n'
import Cookies from 'js-cookie'
import { getLanguage, oGetParam, setI18nData } from '@/utils/index'

import zhCNLocale from 'element-ui/lib/locale/lang/zh-CN'
import zhTWLocale from 'element-ui/lib/locale/lang/zh-TW'
import enLocale from 'element-ui/lib/locale/lang/en'
import itLocale from 'element-ui/lib/locale/lang/it' //意大利语  Italiano
import plLocale from 'element-ui/lib/locale/lang/pl' //波兰语  Polish
import ptLocale from 'element-ui/lib/locale/lang/pt' //葡萄牙语  Português
import deLocale from 'element-ui/lib/locale/lang/de' //德语 German
import csCZLocale from 'element-ui/lib/locale/lang/cs-CZ' //捷克语 Česky
import frLocale from 'element-ui/lib/locale/lang/fr' //法语 Français
import jaLocale from 'element-ui/lib/locale/lang/ja' //日语 日本語
import hoLocale from 'element-ui/lib/locale/lang/nl' //荷兰语 Nederland
import tkLocale from 'element-ui/lib/locale/lang/tr-TR' //土耳其语 Türkçe
import gkLocale from 'element-ui/lib/locale/lang/el' //希腊语 Greek
import spLocale from 'element-ui/lib/locale/lang/es' //西班牙语 Español
import vnLocale from 'element-ui/lib/locale/lang/vi' //越南语 Vietnamese
import krLocale from 'element-ui/lib/locale/lang/ko' //韩语 한국어
import thLocale from 'element-ui/lib/locale/lang/th' //泰语 ไทย
import lmnyLocale from 'element-ui/lib/locale/lang/ro' //罗马尼亚语 Română


import zhCN from './modules/zh-CN'
import zhTW from './modules/zh-TW'
import enUS from './modules/en-US'
import it from './modules/it'
import pl from './modules/pl'
import pt from './modules/pt'
import de from './modules/de'
import csCZ from './modules/cs-CZ'
import fr from './modules/fr'
import ja from './modules/ja'
import ho from './modules/ho'
import tk from './modules/tk'
import gk from './modules/gk'
import sp from './modules/sp'
import vn from './modules/vn'
import kr from './modules/kr'
import th from './modules/th'
import lmny from './modules/lmny'

Vue.use(VueI18n)

export const messages = {
  'cn': {
    _lang: '简体中文',
    ...zhCN,
    ...zhCNLocale
  },
  'hk': {
    _lang: '繁體中文',
    ...zhTW,
    ...zhTWLocale
  },
  'en': {
    _lang: 'English',
    ...enUS,
    ...enLocale
  },
  it: {
    _lang: 'Italiano',
    ...it,
    ...itLocale
  },
  pl: {
    _lang: 'Polish',
    ...pl,
    ...plLocale
  },
  pt: {
    _lang: 'Português',
    ...pt,
    ...ptLocale
  },
  gm: {
    _lang: 'German',
    ...de,
    ...deLocale
  },
  'jk': {
    _lang: 'Česky',
    ...csCZ,
    ...csCZLocale
  },
  'fr': {
    _lang: 'Français',
    ...fr,
    ...frLocale
  },
  'ja': {
    _lang: '日本語',
    ...ja,
    ...jaLocale
  },
  'ho': {
    _lang: 'Nederland',
    ...ho,
    ...hoLocale
  },
  'tk': {
    _lang: 'Türkçe',
    ...tk,
    ...tkLocale
  },
  'gk': {
    _lang: 'Greek',
    ...gk,
    ...gkLocale
  },
  'sp': {
    _lang: 'Español',
    ...sp,
    ...spLocale
  },
  'vn': {
    _lang: 'Vietnamese',
    ...vn,
    ...vnLocale
  },
  'kr': {
    _lang: '한국어',
    ...kr,
    ...krLocale
  },
  'th': {
    _lang: 'ไทย',
    ...th,
    ...thLocale
  },
  'lmny': {
    _lang: 'Română',
    ...lmny,
    ...lmnyLocale
  },
}

// 动态加载语言文件
// const langFile = require('../i18n/data/i18n.json');

// let i18nData = setI18nData(langFile.data);

// let keys = Object.keys(zhCN);
// for(let k in i18nData){
//   let obj = i18nData[k];
//   i18nData[k] = resetObj(obj);
// }

// function resetObj(obj){
//   let o = {};
//   keys.forEach((item)=>{
//     o[item] = obj[item]
//   });
//   return o
// }


// console.info("i18nData...........", i18nData)
// const locales = [
//   { key: 'cn', data: i18nData.chinese ,notice:"简体中文"},//简体中文
//   { key: 'hk', data: i18nData.traditionalChinese ,notice:"繁体中文"},//繁体中文
//   { key: 'en', data: i18nData.english ,notice:"英文"},//英文
//   { key: 'it', data: i18nData.italiano ,notice:"意大利文"},//意大利文
//   { key: 'pl', data: i18nData.polish ,notice:"波兰语"},//波兰语
//   { key: 'pt', data: i18nData.portuguese ,notice:"葡萄牙语"},//葡萄牙语
//   { key: 'gm', data: i18nData.german ,notice:"德语"},//德语
//   { key: 'jk', data: i18nData.czech ,notice:"捷克语"},//捷克语
//   { key: 'fr', data: i18nData.french,notice:"法语" },//法语
//   { key: 'ja', data: i18nData.japanese ,notice:"日语"},//日语
//   { key: 'ho', data: i18nData.nederland ,notice:"荷兰语"},//荷兰语
//   { key: 'tk', data: i18nData.turkish ,notice:"土耳其语"},//土耳其语
//   { key: 'gk', data: i18nData.greek ,notice:"希腊语"},//希腊语
//   { key: 'sp', data: i18nData.espanol ,notice:"西班牙语"},//
//   { key: 'vn', data: i18nData.vietnamese ,notice:"越南语"},//
//   { key: 'kr', data: i18nData.korean ,notice:"韩语"},//
//   { key: 'th', data: i18nData.thai ,notice:"泰语"},//
//   { key: 'lmny', data: i18nData.romanian ,notice:"罗马尼亚语"},//
// ]
// locales.forEach((item) => {
//   Object.keys(messages).forEach(i => {
//     if (item.key === i) {
//       messages[i] = {
//         ...messages[i],
//         ...item.data
//       }
//     }
//   })
// })

let lang = getLanguage();

//地址是否携带语言参数
let urlParams = oGetParam();
if (urlParams.language && Object.keys(messages).includes(urlParams.language)) {
  lang = urlParams.language;
}

Cookies.set('language', lang);

export default new VueI18n({
  locale: lang,
  messages
})
