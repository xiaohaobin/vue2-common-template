

import {oGetParam, paramObj} from "@/utils/index"

export const appUserMinxins = {   
  data(){
    return {
      loading:false,
      params:{},
    }
  },
  // components:{},
  // provide(){//提供给子组件的参数
  //     return {
  //         superParams:this
  //     }
  // },
  // inject: ['superParams'],//父组件提供参数
  props:{}, 
  // computed:{},   
  watch:{},
  created(){},
  mounted(){},
  methods:{
    //获取当前手机平台 类型
    getMobileSysType() {
        let u = navigator.userAgent;
        let isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1; //android终端
        let isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端
        if(isAndroid){
            return 'android';
        }else if(isiOS){
            return 'ios'
        }
    },
    handleLogin(fn) {
       
      this.loading = true
      let params = paramObj(window.location.href);
      this.params = params;
      console.log(params,"params")
     
      this.$store
        .dispatch('user/loginByUrlParam', params)
        .then(async () => {       
         
          fn && fn();

          this.$store
                .dispatch('common/getPlantBasicList')
                .then(() => {
                  console.log(this.$store.getters['common/getPlantList'],"电站数据...")
                 
                });

                
            
        })
        .catch(() => {
          this.loading = false
        })
    },
  },
  destroyed(){},
  beforeRouteLeave(to, from, next){
    next();
    //   TODO
  },
}