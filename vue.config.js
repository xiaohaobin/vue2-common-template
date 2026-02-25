/**
 * @author xiaohaobin
 * @description cli配置
 */

const path = require('path')
const {
  publicPath,
  assetsDir,
  outputDir,
  lintOnSave,
  transpileDependencies,
  title,
  abbreviation,
  devPort,
  providePlugin,
  build7z,
  donation,
  imageCompression,
  envName,
} = require('./src/config')
const { webpackBarName, webpackBanner, donationConsole } = require('layouts')

if (donation) donationConsole()
const { version, author } = require('./package.json')
const Webpack = require('webpack')
const WebpackBar = require('webpackbar')
const FileManagerPlugin = require('filemanager-webpack-plugin')
const dayjs = require('dayjs')
const date = dayjs().format('YYYY_M_D')
const time = dayjs().format('YYYY-M-D HH:mm:ss')
process.env.VUE_APP_ENV_NAME = envName || '环境未知'
process.env.VUE_APP_TITLE = title || 'vue2-xhb-template'
process.env.VUE_APP_AUTHOR = author || 'xiaohaobin'
process.env.VUE_APP_UPDATE_TIME = time
process.env.VUE_APP_VERSION = version

const resolve = (dir) => path.join(__dirname, dir)

const defaultDevServerAfter = function(app, server, compiler) {
  // 在 dev server 启动后执行自定义逻辑。你可以通过它来配置一些自定义行为，比如修改服务内容、代理配置等。
}

/**
 * 引入模拟数据模块，并配置部署模拟服务和接口
 * 环境标识： 'development','test','dev' 默认都是开发环境
 * 
 * npm run serve => .env
 * npm run build => .env.production
*/
const mockServer = () => {
  console.log(`环境：${ process.env.NODE_ENV}`)
  // const development_env_list = ['development','test','dev'];  
  // if (development_env_list.includes(process.env.NODE_ENV)) return require('./mock')
  // else return defaultDevServerAfter

  return defaultDevServerAfter
}
// 去除打印
const TerserPlugin = require('terser-webpack-plugin');
//打包可视化
// const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
// 导入多线程
const HappyPack = require('happypack');
const os = require('os');
// 开辟一个线程池，拿到系统CPU的核数，happypack 将编译工作利用所有线程
const happyThreadPool = HappyPack.ThreadPool({ size: os.cpus().length });


module.exports = {
  publicPath,
  assetsDir,
  outputDir,
  // lintOnSave,
  lintOnSave: false,

  transpileDependencies,
  devServer: {
    hot: true,
    port: devPort,
    open: true,
    noInfo: false,
    overlay: {
      warnings: true,
      errors: true,
    },
    after: mockServer(),
    proxy: {
      '/server_': {//server全球
        target: 'https://server.growatt.com/', // 
        changeOrigin: true, // 
        pathRewrite: {
          '^/server_': ''  // 
        }
      },
      '/local': {//本地的接口
        // target:'http://20.60.5.235:8848/ShineMaster-X/cgi-bin/', //  http://20.60.5.235:51070/cgi-bin json\form-generator\regular\regularList.json
        target: 'http://20.60.5.235:61823/json/form-generator/', //  直接在vscode运行打包的项目
        changeOrigin: true, // 
        pathRewrite: {
          '^/local': ''  // 
        }
      },
      '/server-test': {//测试环境接口
        target: 'http://20.6.1.221:9530/', // 
        changeOrigin: true, // 
        pathRewrite: {
          '^/server-test': ''  // 
        }
      },
      '/server-uat': {//内部测试环境接口
        target: 'http://20.6.1.221:9531/', // 
        changeOrigin: true, // 
        pathRewrite: {
          '^/server-uat': ''  // 
        }
      },
      '/zd': {//张迪的接口
        target: 'http://20.60.5.231:9530/', // 
        changeOrigin: true, // 
        pathRewrite: {
          '^/zd': ''  // 
        }
      },
      '/intelligent-zd': {//张迪智能调度的接口
        target: 'http://20.60.5.231:8080/', // 
        changeOrigin: true, // 
        pathRewrite: {
          '^/intelligent-zd': ''  // 
        }
      },
      '/czm': {//陈子鸣的接口
        target: 'http://20.60.5.104:8080/', // 
        changeOrigin: true, // 
        pathRewrite: {
          '^/czm': ''  // 
        }
      },
      '/cdn': {// CDN
        target: 'https://cdn.growatt.com/', // 
        changeOrigin: true, // 
        pathRewrite: {
          '^/cdn': ''  // 
        },
      },
      '/test-cdn': {//test CDN
        target: 'https://test-cdn.growatt.com/', // 
        changeOrigin: true, // 
        pathRewrite: {
          '^/test-cdn': ''  // 
        },
      },
    },
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
  },
  configureWebpack(config) {
    if (process.env.NODE_ENV === 'production' || process.env.NODE_ENV === 'test') {
      // 为生产环境修改配置...
      config.optimization = {
        minimize: true, // 确保启用了压缩
        minimizer: [
          new TerserPlugin({
            terserOptions: {
              compress: {
                warnings: false,
                // 开启生产环境的压缩
                drop_console: true, // 移除console
                drop_debugger: true, // 移除debugger
              },
            },
            extractComments: false, // 移除注释
          }),
        ],
      };

      config.plugins.push(
        // 解决端口被占用的问题
        // new BundleAnalyzerPlugin({
        //   analyzerMode: 'server',
        //   analyzerHost: '127.0.0.1',//ip地址
        //   analyzerPort: 8880,//设置个未使用的端口就行，默认端口为8888
        //   reportFilename: 'report.html',
        //   defaultSizes: 'parsed',
        //   openAnalyzer: true,//浏览器自动打开
        //   generateStatsFile: false,
        //   statsFilename: 'stats.json',
        //   statsOptions: null,
        //   logLevel: 'info'
        // }),
        new HappyPack({
          id: 'happybabel',
          loaders: ['babel-loader'],
          threadPool: happyThreadPool
        }),
      );
    }

    return {
      resolve: {
        alias: {
          '@': resolve('src'),
        },
      },
      plugins: [
        new Webpack.ProvidePlugin(providePlugin),
        new WebpackBar({
          name: webpackBarName,
        }),
      ],

    }
  },
  chainWebpack(config) {
    config.plugins.delete('preload')
    config.plugins.delete('prefetch')
    config.module.rule('svg').exclude
      // .add(resolve('src/remixIcon'))
      .add(resolve('src/colorfulIcon')).end()

    // config.module
    //   .rule('remixIcon')
    //   .test(/\.svg$/)
    //   .include.add(resolve('src/remixIcon'))
    //   .end()
    //   .use('svg-sprite-loader')
    //   .loader('svg-sprite-loader')
    //   .options({ symbolId: 'remix-icon-[name]' })
    //   .end()

    config.module
      .rule('colorfulIcon')
      .test(/\.svg$/)
      .include.add(resolve('src/colorfulIcon'))
      .end()
      .use('svg-sprite-loader')
      .loader('svg-sprite-loader')
      .options({ symbolId: 'colorful-icon-[name]' })
      .end()

    /*  config.when(process.env.NODE_ENV === "development", (config) => {
      config.devtool("source-map");
    }); */
    config.when(process.env.NODE_ENV !== 'development', (config) => {
      config.performance.set('hints', false)
      config.devtool('none')
      config.optimization.splitChunks({
        automaticNameDelimiter: '-',
        chunks: 'all',
        cacheGroups: {
          chunk: {
            name: 'vab-chunk',
            test: /[\\/]node_modules[\\/]/,
            minSize: 131072,
            maxSize: 524288,
            chunks: 'async',
            minChunks: 2,
            priority: 10,
          },
          vue: {
            name: 'vue',
            test: /[\\/]node_modules[\\/](vue(.*)|core-js)[\\/]/,
            chunks: 'initial',
            priority: 20,
          },
          elementUI: {
            name: 'element-ui',
            test: /[\\/]node_modules[\\/]element-ui(.*)[\\/]/,
            priority: 30,
          },
          extra: {
            name: 'vab-layouts',
            test: resolve('src/layouts'),
            priority: 40,
          },
        },
      })
      config
        .plugin('banner')
        .use(Webpack.BannerPlugin, [`${webpackBanner}${time}`])
        .end()
      if (imageCompression)
        config.module
          .rule('images')
          .use('image-webpack-loader')
          .loader('image-webpack-loader')
          .options({
            bypassOnDebug: true,
          })
          .end()
    })

    if (build7z) {
      config.when(process.env.NODE_ENV === 'production', (config) => {
        config
          .plugin('fileManager')
          .use(FileManagerPlugin, [
            {
              onEnd: {
                delete: [`./${outputDir}/video`, `./${outputDir}/data`],
                archive: [
                  {
                    source: `./${outputDir}`,
                    destination: `./${outputDir}/${abbreviation}_${outputDir}_${date}.7z`,
                  },
                ],
              },
            },
          ])
          .end()
      })
    }
  },
  runtimeCompiler: true,
  productionSourceMap: false,
  css: {
    requireModuleExtension: true,
    sourceMap: false,
    loaderOptions: {
      scss: {
        additionalData(content, loaderContext) {
          const { resourcePath, rootContext } = loaderContext
          const relativePath = path.relative(rootContext, resourcePath)
          if (relativePath.replace(/\\/g, '/') !== 'src/styles/variables.scss') {
            return `@import "~@/styles/variables.scss";${content}`
          }
          return content
        },
      },
    },
  },
}
