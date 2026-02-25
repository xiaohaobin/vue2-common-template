/**
 * @description 导出默认通用配置
 */
const setting = {
  // 开发以及部署时的URL
  // publicPath: '',
  publicPath: './',
  // 生产环境构建文件的目录名
  outputDir: 'dist',
  // 放置生成的静态资源 (js、css、img、fonts) 的 (相对于 outputDir 的) 目录。
  assetsDir: 'static',
  // 开发环境每次保存时是否输出为eslint编译警告
  lintOnSave: true,
  // 进行编译的依赖
  transpileDependencies: [],
  //标题 （包括初次加载雪花屏的标题 页面的标题 浏览器的标题）
  title: 'vue2-xhb-template',
  envName: process.env.VUE_APP_ENV_NAME,
  //简写
  abbreviation: 'vab',
  //开发环境端口号
  devPort: '81',
  //版本号
  version: process.env.VUE_APP_VERSION,
  copyright: 'haobin.xiao@growatt.com',
  //是否显示页面底部自定义版权信息
  footerCopyright: true,
  //是否显示顶部进度条
  progressBar: true,
  //缓存路由的最大数量
  keepAliveMaxNum: 99,
  // 路由模式，可选值为 history 或 hash
  routerMode: 'hash',
  //不经过token校验的路由
  routesWhiteList: ['/login', '/register', '/404', '/401','/intelligentManagementH5', '/intelligentDetailsH5','/planDetailsH5'],
  //加载时显示文字
  loadingText: '拼命加载中...',
  //token名称
  tokenName: 'token',
  //token在localStorage、sessionStorage存储的key的名称
  // tokenTableName: 'vue-admin-beautiful-2021',
  tokenTableName: 'vue-admin-xhb',
  //token存储位置localStorage sessionStorage
  storage: 'localStorage',
  //token失效回退到登录页时是否记录本次的路由
  recordRoute: true,
  //是否显示logo，不显示时设置false，显示时请填写remixIcon图标名称，暂时只支持设置remixIcon
  logo: 'vuejs-fill',
  //是否显示在页面高亮错误
  errorLog: ['development', 'production'],
  //是否开启登录拦截
  loginInterception: true,
  //是否开启登录RSA加密
  loginRSA: false,
  //intelligence和all两种方式，前者后端权限只控制permissions不控制view文件的import（前后端配合，减轻后端工作量），all方式完全交给后端前端只负责加载
  authentication: 'intelligence',
  //vertical布局时是否只保持一个子菜单的展开
  uniqueOpened: true,
  //vertical布局时默认展开的菜单path，使用逗号隔开建议只展开一个
  defaultOopeneds: ['/vab'],
  //需要加loading层的请求，防止重复提交
  debounce: [
    '/deviceset/readDatalogParam',
    '/deviceset/setDatalogParam',
    '/deviceset/readTLXParam',
    '/deviceset/readMAXParam',
    '/deviceset/readINVParam',
    '/deviceset/setDeviceParam',
    '/device/info/updateDeviceInfo',
    '/device/info/delDeviceInfo',
    '/device/info/getDevicesList',
    '/datalog/addDatalog',
    '/datalog/editDatalog',
    '/datalog/delDatalog',
    '/system/oss/uploadPlantImg',
    '/plant/delPlant',
    '/plant/createPlant',
    '/plant/getPlantList',
    '/device/info/getPlantTree',
    '/login',
    '/intelligent/deleteIntelligentDevice',
    '/intelligent/enableOrDisableIntelligentDevice',
    '/intelligent/saveIntelligentDevice',
    '/intelligent/addRates',
    '/intelligent/addScheduleMode',
    '/intelligent/listIntelligentDevice',
    '/intelligent/smartPlanningChart',
    '/intelligent/revenueChart',
    '/intelligent/priceChart',
    '/plant/overview/data',
    '/system/weather/data',
    '/plant/overview/pvCardDetail/hour',
    '/plant/overview/batteryCardDetail/hour',
    '/plant/overview/payLodCardDetail/hour',
    '/plant/overview/gridCardDetail/hour',
    '/plant/overview/paramCompare/hour',
    '/plant/overview/paramCompareDevice',
    '/device/info/getDeviceInfo/',
    '/plant/getPlantBasicList',
  ],
  //需要自动注入并加载的模块
  providePlugin: { maptalks: 'maptalks', 'window.maptalks': 'maptalks' },
  //npm run build时是否自动生成7z压缩包
  build7z: false,
  //代码生成机生成在view下的文件夹名称
  templateFolder: 'project',
  //是否显示终端donation打印
  donation: true,
  //是否开启图片压缩
  imageCompression: false,
  //请求头字段（后端需要）
  requestHeaderField: 'Authorization',
  // 系统主题颜色列表
  colorList: [
    "#f53f3f",
    "#fa8c16",
    "#ffd666",
    "#7cb305",
    "#50941C",
    "#08979c",
    "#40a9ff",
    "#69c0ff",
    "#597ef7",
    "#b37feb",
    "#ffa940",
    "#1890ff",
    "#13c2c2",

  ],
  //分页配置初始化参数
  paginationConfig: {
    pageSize: 10,
    pageNum: 1
  },
  // 前后端国际化标识对应表
  /**
   * 当需要切换语言时, http header 传 content-language
zh:简体中文,zh_TW:繁体中文,en:英语,fr:法语,de:德语,it:意大利语,ja:日语,ko:韩语,
pl:波兰语,tr:土耳其,vi:越南语,th:泰语,nl:荷兰语,pt:葡萄牙语,es:西班牙语,el:希腊语,
cs:捷克语,ro:罗马尼亚语,hu:匈牙利语
   * */ 
  webAndServerLangSignList: [
    { key: 'cn' ,serverKey: 'zh', notice:"简体中文"},//简体中文
    { key: 'hk' ,serverKey: 'zh_TW', notice:"繁体中文"},//繁体中文
    { key: 'en' ,serverKey: 'en', notice:"英文"},//英文
    { key: 'it' ,serverKey: 'it', notice:"意大利文"},//意大利文
    { key: 'pl' ,serverKey: 'pl', notice:"波兰语"},//波兰语
    { key: 'pt' ,serverKey: 'pt', notice:"葡萄牙语"},//葡萄牙语
    { key: 'gm' ,serverKey: 'de', notice:"德语"},//德语
    { key: 'jk' ,serverKey: 'cs', notice:"捷克语"},//捷克语
    { key: 'fr' ,serverKey: 'fr', notice:"法语" },//法语
    { key: 'ja' ,serverKey: 'ja', notice:"日语"},//日语
    { key: 'ho' ,serverKey: 'nl', notice:"荷兰语"},//荷兰语
    { key: 'tk' ,serverKey: 'tr', notice:"土耳其语"},//土耳其语
    { key: 'gk' ,serverKey: 'el', notice:"希腊语"},//希腊语
    { key: 'sp' ,serverKey: 'es', notice:"西班牙语"},//
    { key: 'vn' ,serverKey: 'vi', notice:"越南语"},//
    { key: 'kr' ,serverKey: 'ko', notice:"韩语"},//
    { key: 'th' ,serverKey: 'th', notice:"泰语"},//
    { key: 'lmny' ,serverKey: 'ro', notice:"罗马尼亚语"},//
  ],
  defaultLanguage:'cn',//默认语言
}
module.exports = setting
