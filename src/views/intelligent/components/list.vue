<template>
  <div class="intelligent-list-box pt-20 pb-20 pl-10 pr-10"  id="intelligentListBoxDOM" ref="intelligentListBoxDOM">
    <div class="flex-space-between pl-10 pr-10">
      <el-button type="primary" @click="handleAdd" icon="el-icon-plus" size="middle" >
        创建计划
        <!-- <b>创建计划 </b>
        <i class="el-icon-circle-plus"></i> -->
      </el-button>
      <span class="fs-16">
        <span>已添加设备</span>
        (<span>{{ mainList.length }}</span>)
      </span>
    </div>

    <!-- 固定匡高模式 sss -->
    <div class="mt-20 intelligent-main-list flex-wrap-fixed-height pl-10 pr-10" >
      <div class="intelligent-main-list-content"  :style="getCardMarginStyle(index)" v-for="(item,index) in mainList" :key="index">
        <div class="flex-space-between intelligent-main-list-content-header " :class="item.enable ? effectClassName : ''">
           <div class="fs-16">
              <span class="mr-15 intelligent-main-list-content-header-icon" v-if="item.enable " >               
                <svg class="iconpark-icon" v-if="item.planType == 1"><use href="#shoudongmoshitubiao"></use></svg>
                <svg class="iconpark-icon" v-else><use href="#zidongmoshitubiao"></use></svg>               
              </span>
              <span class="mr-15 intelligent-main-list-content-header-icon" v-else>               
                <svg class="iconpark-icon" v-if="item.planType == 1"><use href="#shoudongmoshitubiaoguan"></use></svg>
                <svg class="iconpark-icon" v-else><use href="#zidongmoshitubiaoguan"></use></svg>   
              </span>
              <b>{{ item.planType == 1 ? '手动模式' : '自动模式' }}</b>
           </div> 
           <div class="">
            <el-link :underline="false" class="fs-16 intelligent-main-list-content-header-icon-delete" @click="handleDelete(item)">
              <svg class="iconpark-icon"><use href="#shanchu-dbdn1dhm"></use></svg>
            </el-link>   
           </div>
        </div>

        <div class="intelligent-main-list-content-body">
          <div class="fs-18 mb-10"><b>{{ item.plantName || '--'}}</b></div>
          <span class="fs-14 text-span">SN：{{ item.serialNum }}</span>
        </div>

        <div class="flex-space-between intelligent-main-list-content-footer">
            <el-switch  v-model="item.enable" type="primary" @change="setDisabledItem(item)"></el-switch>
            <el-link :underline="false" class="fs-14 " @click="handleShowMore(item)" type="primary">
              More<svg class="iconpark-icon link-more-icon"><use href="#xiangyoujiantou"></use></svg>
            </el-link>
        </div>
      </div>
    </div>
    <!-- 固定匡高模式 eee -->

    <diy-page :total="total" @handleSizeChange="handleSizeChangeFn" @handleCurrentChange="handleCurrentChangeFn" ref="diyPageDOM" class="intelligent-list-pager"></diy-page>
  </div>
</template>

<script>
  import diyPage from '@/components/common/diyPage'
  const {
    paginationConfig,
  } = require('@/config')

  import {doDelete, listIntelligentDevice, setDisabledItem} from '@/api/intelligent'
  prettyLog.info("信息：","智能调度列表")
  
  export default {
    name:"mainList",
    data(){
      return{
        mainList:[//planType 0,1 分别代表自动模式和手动模式          
          
        ],
        cardWidth:339,//卡片宽度
        cardHeight:166,//卡片高度
        cardRowSpace:20,//卡片横向间距
        cardColSpace:20,//卡片纵向间距
        minCardSpace: 5,//最小卡片间距
        everyRowCardNum:5,//每行卡片个数
        total:0,//总条数
        queryData:{
          ...paginationConfig, 
          // ...{orderByColumn:'creatDate'}//排序字段--默认按照创建时间排序
        },//分页配置
        showCard:true,
        effectClassName:'glowing-element',//'breathe-box-default'
      }
    },
    components:{diyPage},
    // provide(){//提供给子组件的参数
    //     return {
    //         superParams:this
    //     }
    // },
    // inject: ['superParams'],//父组件提供参数
    props:{}, 
    computed:{
     
    },   
    watch:{},
    created(){
      this.getMainList();
    },
    mounted(){
      this.$nextTick(()=>{
        this.getSpaceAndCardNumByEve();       
      });
       //监听全局窗口变化，图表重载
       this.windowResize()
    },
    methods:{
      async windowResize(){
          window.addEventListener('resize',  ()=>{
            this.$nextTick(()=>{
              this.getSpaceAndCardNumByEve();       
            });
          });
      },
      //根据当前分辨率下容器宽度，固定的卡片宽高，获取卡片之间的间距，容器每一行卡片的个数
     getSpaceAndCardNumByEve(){
      let intelligentListBoxDOM = this.$refs.intelligentListBoxDOM;
      if(!intelligentListBoxDOM){
        window.getSpaceAndCardNumByEveTimer = setTimeout(()=>{
          this.getSpaceAndCardNumByEve();
        },500)
        return;
      }

      let warpWidth = intelligentListBoxDOM.offsetWidth;
      if(warpWidth === 0 ){
        window.getSpaceAndCardNumByEveTimer = setTimeout(()=>{
          this.getSpaceAndCardNumByEve();
        },500)
        return;
      }
      clearTimeout(window.getSpaceAndCardNumByEveTimer);
     
      let boxWidth = warpWidth - 40;//需要减去内边距

      let cardNumForRow = Math.floor(boxWidth / this.cardWidth);//每行卡片个数
      //剩余总卡片间距
      let spaces = boxWidth % this.cardWidth;
      // 考虑到右侧滚动条的情况
      spaces = spaces - (isChrome() ? 15 : 25);//谷歌15 其他 25

      let cardSpaceNum = cardNumForRow - 1;//卡片间距个数
      let cardSpace = spaces / cardSpaceNum;
      if(cardSpace >= this.minCardSpace){//间隔至少5
        cardSpace = Math.floor(cardSpace*100)/100;//下取舍
        this.cardRowSpace = cardSpace;
        this.cardColSpace = cardSpace;
        this.everyRowCardNum = cardNumForRow;
      }else{//间距太小，重新计算，重定义卡片间隔
        spaces = this.cardWidth + spaces;
        this.cardRowSpace = spaces / (cardSpaceNum-1);
        this.cardRowSpace = Math.floor(this.cardRowSpace*100)/100;
        this.cardColSpace = 20;
        this.everyRowCardNum = cardNumForRow - 1;
      }    
      function isChrome() {
        const userAgent = navigator.userAgent.toLowerCase();
        return userAgent.indexOf('chrome') > -1 && userAgent.indexOf('safari') > -1;
      }
     },
     //根据卡片索引，每行卡片个数，卡片横纵间距，返回卡片项的外边距样式
     getCardMarginStyle(index){
       let style = {
        // marginLeft: (this.cardRowSpace /2) + 'px',
        // marginRight: (this.cardRowSpace /2) + 'px',
        marginTop: (this.cardColSpace /2) + 'px',
        marginBottom: (this.cardColSpace /2) + 'px',
       };
       //判断当前索引是否在第一行
       if(index < this.everyRowCardNum){
        style.marginTop = 20 + 'px';
       }
       //判断当前索引是否在最后一行
       if(index > this.mainList.length - this.everyRowCardNum){
        style.marginBottom = 20 + 'px';
       }
       if(index % this.everyRowCardNum === 0){//第一个卡片
          style.marginRight = (this.cardRowSpace /2) + 'px';
       }else if(index % this.everyRowCardNum === this.everyRowCardNum - 1){
        //每行的最后一个卡片
          style.marginLeft = (this.cardRowSpace /2) + 'px';
       }else{
          style.marginLeft = (this.cardRowSpace /2) + 'px';
          style.marginRight = (this.cardRowSpace /2) + 'px';
       }
       return style;
      },     
      handleAdd(){
        this.$emit('handleAdd')
      },
      handleDelete(item){
        this.$baseConfirm(`你确定要删除电站 ${item.plantName} 的计划？`, null, async () => {
          const res = await doDelete({ id: item.id })
          // this.$baseMessage(msg, 'success')
          this.getMainList();
        })
      },
      handleShowMore(item){
        this.$emit('handleShowMore',item);
        sessionStorage.setItem("intelligent-more-params", JSON.stringify(item));
        this.$router.push(
          { 
            name: 'PlanDetails',
            params:item 
          }
        );
        
      },
      handleSizeChangeFn(val){
        console.log(`当前页数目: ${val}`);
        this.queryData.pageSize = val;
        this.getMainList();
      },
      handleCurrentChangeFn(val){
        console.log(`当前页: ${val}`);
        this.queryData.pageNum = val;
        this.getMainList();
      },
      //获取主表
      async getMainList(){
        try {
          let res = await listIntelligentDevice({...this.queryData});
          if(res.code === 200){
            this.total = res.data.total;
            res.data.records.forEach((item)=>{
              item.enable = item.enable === 1 ? true : false;
            })
            this.mainList = res.data.records;

            this.$emit('initMainList',this.mainList);
            this.showCard = this.mainList.length > 0;
          }
        } catch (error) {
          
        }
      
      },
      // 禁用启用
      async setDisabledItem(item){
        try {
          let res = await setDisabledItem({
            id:item.id,
            enable:item.enable ? 1 : 0
          });
          // if(res.code !== 200){
          //   item.enable = !item.enable;
          // }
        } catch (error) {
          console.log('请求失败')
          item.enable = !item.enable;
        }
      },
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
$intelligent-list-card-width: 339px;
$intelligent-list-card-height: 166px;

.intelligent-list-box{
  background: #F4F6F8;
  border-radius: 8px;
  height: 86vh;
  // margin-top:15px ;
  
  box-sizing: border-box;
  position: relative;
  // padding-bottom:50px ;
  .intelligent-list-pager{
    position: fixed;
    right: 3%;
    bottom: 4%;
  }
  .intelligent-main-list{
    box-sizing: border-box;
    height: calc(100% - 110px);
    overflow: auto;
    width:100%;
    .intelligent-main-list-content{
        box-sizing: border-box;
        background: #FFFFFF;
        border-radius: 8px;
        // margin: 20px;
        box-sizing: border-box;
        // box-shadow: 0px 0px 2px 2px rgba(0, 0, 0, 0.1);
        border:1px solid rgba(0, 0, 0, 0.1);
        width: $intelligent-list-card-width;
        height: $intelligent-list-card-height;   
        .intelligent-main-list-content-header{
          padding: 12px;
          border-bottom: 1px solid $Gray-3;
          .intelligent-main-list-content-header-icon-delete{
            position: relative;
            top: -2px;
          }
        } 
        .intelligent-main-list-content-body{
          padding: 12px;
          .text-span{
            color: $Gray-11;
          }
        }
        .intelligent-main-list-content-footer{
          padding: 12px;
        }
        
        .intelligent-main-list-content-header-icon svg{
          transform: scale(1.4);
          margin-bottom: 3px;
        }   
        .intelligent-main-list-content-header-icon-delete:hover svg{
          color: $base-color-red;
        }
        .link-more-icon{
          color: $base-color-default;
        }
      }  
  }
}

//  边框流光动画效果
    .glowing-element{
        position: relative;
    }
    .glowing-element::before {
    content: "";
    position: absolute;
    bottom: 0;
    left: 0;
    animation-name: glowAnimation;
    animation-duration: 5s;
    animation-iteration-count: infinite;
    animation-timing-function: linear;

    width: 150px;
    height: 1.5px;
    // background: linear-gradient(to right, #fff, $base-color-default);
    background: linear-gradient(to right, #fff, $base-color-default, $base-color-primary);
  }
  
  @keyframes glowAnimation {
    // 0% {
    //   transform: translateX(0%);
    //   background-color: #fff;
    // }
    
    // 50% {
    //     transform: translateX(118.5px);
    //     background-color: #00aa00;
        
    // }
   
    // 100% {
    //   transform: translateX(237px);
    //   background-color: #005500;
    // }

    0% {
        transform: translateX(0%);
        width: 30px;
        opacity: 0.2;
    }
    12.5% {
        transform: translateX(46.75px);
        width: 60px;
        opacity: 0.4;
    }

    25% {
        transform: translateX(93.5px);
        width: 90px;
        opacity: 0.6;
    }
    37.5% {
        transform: translateX(140.25px);
        width: 120px;
        opacity: 0.8;
    }
    
    50% {
        transform: translateX(187px);
        width: 150px;
        opacity: 1;
    }
    75% {
        transform: translateX(187px);
        opacity: 0.1;
    }
    
    100% {
        transform: translateX(187px);
        opacity: 0;
    }
  }
</style>