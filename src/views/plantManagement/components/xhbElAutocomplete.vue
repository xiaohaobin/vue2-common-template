<template>
    <div class="xhb-el-autocomplete" ref="xhbElAutocompleteDOM" :key="xhbElAutocompleteKey">
      <el-autocomplete
        v-model="val"
        :fetch-suggestions="querySearch"
        :placeholder="placeholder"
        @select="handleSelect"
        :style="comStyle"
      ></el-autocomplete>
    </div>
</template>

<script>
  export default {
    name:"xhbElAutocomplete",
    data(){
      return{
        restaurants: [],
        val: this.value,
        xhbElAutocompleteKey:+new Date(),
      }
    },
    // components:{},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{
      list:{
          type: Array,
          default:[
          //   {label:'肖浩彬',value:'肖浩彬'},
          ]
      },
      placeholder:{
          type: String,
          default:'input_hint'
          // default:'请输入'
      },
      //筛选字段
      filter_key:{
          type: String,
          default:'label'
      },
      value:{
          type: String,
          default:''
      },
      canQueryLength:{//默认输入四个字符才模糊检索建议提供
        type: Number,
        default:4
      },
      comStyle:{
        type:Object,
        default:function(){
          return {}
        }
      }
    }, 
    computed:{
      placeholderText(){
        return this.placeholder == 'input_hint' ? this.$t('input_hint') : this.placeholder;
      }
    },   
    watch:{
      val(newValue){
          this.$emit('input', newValue);//父子组件双向数据绑定value输入
      }
    },
    created(){},
    mounted(){
      this.restaurants = JSON.parse( JSON.stringify(this.list) );
    },
    methods:{
      querySearch(queryString, cb) {
          if(queryString && queryString.length >= this.canQueryLength){//长度4以上才做检索
              var restaurants = this.restaurants;
              var results = queryString ? restaurants.filter(this.createFilter(queryString)) : restaurants;
              // 调用 callback 返回建议列表的数据
              cb(results);
          }else{
              cb([]);
          }

      },
      createFilter(queryString) {
          return (restaurant) => {
              // console.info(restaurant,"restaurant")
              return (restaurant[this.filter_key].toLowerCase().indexOf(queryString.toLowerCase()) >= 0);
          };
      },
      handleSelect(item) {
          this.val = item.value;
          this.$emit("handleSelect",item)
      }
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss">
</style>