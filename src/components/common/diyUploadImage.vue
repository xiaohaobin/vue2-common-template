<template>
  <div>
      <el-upload ref="diyUploadImage" :file-list="plantImgFileList" :action="activeUrl" :multiple="mainMultiple" :limit="limit"
        :auto-upload="autoUpload" :before-upload="plantImgBeforeUpload" list-type="picture-card" :on-exceed="plantImgOnExceed"        
        :on-preview="handlePictureCardPreview"
        :on-remove="handleRemove"  
        :on-success="onSuccess"  
        :on-error="onError"  
        :headers="mainHeaders"
        :data="data"
        :http-request="httpRequest"
        v-show="isShowUpload()"   
        accept="image/*" :name="fieldName" :on-change="plantImgOnChange">
        <i class="el-icon-plus"></i>
        <div slot="tip" class="el-upload__tip" v-if="tipContentTxt && tipContentTxt.length">{{ tipContentTxt }}</div>
      </el-upload>

      <!-- 单个上传的组件sss -->
      <div v-if="plantImgFileList.length === 1 && limit === 1" class="diy-preview-upload-box flex-center-middle" :style="{width:size+'px', height:size+'px'}">
        <el-image 
          style="width: 100%; height: 100%;border-radius: 6px;"
          ref="plantImgPreview"
          @load="hiddenImgLoad"
          :src="oneImageUrl" 
          :preview-src-list="oneImageUrl !== '' ? [oneImageUrl] : []">
        </el-image>
      
        <!-- <div class="diy-preview-upload-box-delete">
          <span @click="plantImgFileList = []"><i class="el-icon-close"></i></span>
        </div> -->
        <div class="diy-preview-upload-box-tool flex-center-middle">            
            <i class="el-icon-zoom-in ml-10 mr-10 fs-20" @click="plantImgPreviewFn"></i>
            <i class="el-icon-delete ml-10 mr-10 fs-20" @click="deleteOneImg"></i>
        </div>
      </div>

      <el-dialog :visible.sync="dialogVisible" :modal="true"
                    :append-to-body="true"
                    :modal-append-to-body="true"
                    :close-on-click-modal="false">
        <img width="100%" :src="dialogImageUrl" alt="">
      </el-dialog>

      <!-- <el-image 
          style="width: 100px; height: 100px;border-radius: 6px;"
          v-if="initPreviewImg2.length"
          :src="initPreviewImg2[0]" 
          :preview-src-list="initPreviewImg2">
        </el-image> -->
        <!-- <img width="100%" :src="initPreviewImg2[0]" alt="" @load="hiddenImgLoad" ref="hiddenImgDOM" style="width: 100px; height: 100px;border-radius: 6px;"> -->
  </div>
</template>

<script>
  import {getAccessToken} from '@/utils/accessToken'
  import {
    uploadImg
  } from '@/api/common';
  import { resetDataType} from '@/utils/index'

  import {
    requestCDN
  } from '@/utils/proxyRequest';

  import {cdn} from '@/config/net.config.js'
  import * as html2canvas from '@/utils/html2canvas.min.js'

  export default {
    // name:"",
    data(){
      return{
        plantImgFileList:[], 
        tipContentTxt:'',   
        dialogImageUrl: '',
        dialogVisible: false,
        mainMultiple:false,  
        mainHeaders:{'Authorization': getAccessToken()} ,
        oneImageUrl: '',
        initPreviewImg2:[]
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
      //上传地址
      activeUrl:{
        type:String,
        default:'https://jsonplaceholder.typicode.com/posts/',
      },
      multiple:{//是否多选
        type:Boolean,
        default:false
      },
      limit:{//限制上传个数
        type:Number,
        default:1
      },
      autoUpload:{//是否自动上传
        type:Boolean,
        default:false
      },
      limitSize:{//限制上传大小（单位：M）
        type:Number,
        default: 5
      },
      fieldName:{
        type:String,
        default:'imageField',
      },
      tipContent:{
        type:String,
        default:'',
      },
      size:{//组件大小（单位：px）
        type:Number,
        default:148,
      },
      headers:{//请求头
        type:Object,
        default:function(){
          return {xhb:123}
        }
      },
      data:{//上传时附带的额外参数
        type:Object,
        default:function(){
          return {}
        }
      },
      initPreviewImg:{//初始化组件，选用回写预览的图片列表
        type:Array,
        default:[]
      }
    }, 
    // computed:{},   
    watch:{
      plantImgFileList(n,o){
        this.$nextTick(()=>{
          if(this.plantImgFileList[0] && this.plantImgFileList[0].url) this.oneImageUrl = this.plantImgFileList[0].url          
        })
      }

    },
    created(){
      this.mainHeaders = {...this.mainHeaders, ...this.headers};
      if(this.tipContent && this.tipContent.length){
        this.tipContentTxt = this.tipContent
      }else{
        this.tipContentTxt = '只能上传不超过 '+ this.limitSize +'MB 的image/*文件';
      }
      
      this.mainMultiple = this.multiple;
      if(this.limit === 1) this.mainMultiple = false;

      //回写预览图
      this.backPreviewImg()
      
      this.initPreviewImg2 = this.initPreviewImg;
      
    },
    mounted(){
      //修改组件宽高
      this.resetUploadSize();
      
    },
    methods:{
      // 清空上传图
      clearImg(){
        this.oneImageUrl = '';
        this.plantImgFileList = [];
      },
      //回写预览图
      backPreviewImg(){
        if(this.initPreviewImg.length){
          let list = [];
          if(this.limit === 1) this.oneImageUrl = this.initPreviewImg[0];
          this.initPreviewImg.forEach((item,index)=>{            
            this.getImageFileFromUrl(item).then((response)=>{              
              list.push(response)
              this.plantImgFileList = list;     
              // console.log(response,"回写预览图cg..............")
              this.$emit(
                'uploadInitImageChange',
                {
                  fieldName:this.fieldName, 
                  // files: this.plantImgFileList ,
                  // fileInfo:response,
                   firstFileName: response.name
                  });         
            })
            .catch((e)=>{
              console.error(e)
            });
          });
  
        }else{
          this.oneImageUrl = '';
          this.plantImgFileList = [];
        }
      },
      //监听隐藏图加载完成事件
      hiddenImgLoad(){
        // 服务器无法代理，且需要文件对象的情况下
        // this.$nextTick(()=>{
        //   let imgElement = this.$refs.plantImgPreview;
        //   console.log(imgElement,"imgElement")
        //   this.getFileObjectFromImgDOM(imgElement,"test",(file)=>{
        //     console.log(file,"最终文件")
        //   })
        // })
        
      },
      //根据DOM 图片对象，文件名，转
      getFileObjectFromImgDOM(imgNode, fileName, cb) {
        let _this = this;
        html2canvas(imgNode).then(
					function(image){
						var base64 = image.toDataURL();
            let file = _this.base64ToFile(base64, fileName || "file"); //base64转File
            cb && cb(file)
					}
				);
      },
      /**
			 * base64 转图片对象
			 * @param {Object || String} urlData base64
			 * @param {String} fileName 文件名
			*/
			base64ToFile(urlData, fileName) {
				let arr = urlData.split(',');
				let mime = arr[0].match(/:(.*?);/)[1];
				let bytes = atob(arr[1]); // 解码base64
				let n = bytes.length
				let ia = new Uint8Array(n);
				while (n--) {
					ia[n] = bytes.charCodeAt(n);
				}
				let imgFile = new File([ia], fileName, { type: mime });
        return {raw:imgFile, name:fileName, }
			},
     
      /**
       * 根据图片url转为文件对象
       * @param {String} url	文件地址
       * @param {String} imageName 文件名
       * @returns {Promise<unknown>}
       */
      getImageFileFromUrl(url, imageName) {
        let lastL = url.lastIndexOf('/');
        let fileName = url.slice(lastL+1);
        imageName = imageName || fileName;

        let lastDoot = url.lastIndexOf('.');
        let imgType = url.slice(lastDoot+1);

        return new Promise(async (resolve, reject) => {
          let blob = null;   
          resolve({ name:imageName, url});      // 服务器无法正常代理请求情况下，不再请求使用cdn
          

          // let res = await requestCDN({ 
          //   type: 'get',
          //   url:url.replace(cdn, '/'),
          //   data:{},
          //   header:{
          //     'Accept': 'image/'+imgType,
          //   },
          //   responseType: 'blob'  
          // }).then((res)=>{
            
          //   blob = res.data;
          //   let imgFile = new File([blob], imageName, { type: 'image/'+imgType });
          //   // console.log('读取图片',res.data,imgFile)
          //   resolve({raw:imgFile, name:imageName, url});
          // })
          
        });
      },
      //单个图片限制的时候删除图片回调
      deleteOneImg(){
        this.plantImgFileList = [];
        this.$emit('delete',{fieldName:this.fieldName, files: this.plantImgFileList});
      },
      plantImgBeforeUpload(file) {
        this.$emit('beforeUpload',{file});
        let isRightSize = file.size / 1024 / 1024 < this.limitSize;
        if (!isRightSize) {
          this.$message.error(this.tipContentTxt)
        }
        let isAccept = new RegExp('image/*').test(file.type)
        if (!isAccept) {
          this.$message.error('应该选择image/*类型的文件')
        }
        return isRightSize && isAccept
      },
      plantImgOnExceed(a,b){
        this.$emit('exceed',[a,b]);
      },
      plantImgOnChange(a,b){
        this.plantImgFileList = b;
        this.$emit('change',{fieldName:this.fieldName, files:b});

        this.$nextTick(()=>{
          //修改组件宽高
          this.resetUploadSize();
        })
        console.log(this.plantImgFileList,"change")      
      },
      plantImgPreviewFn(){
        this.dialogImageUrl = this.plantImgFileList[0].url;
        this.dialogVisible = true;
      },
      isShowUpload(){
        if(this.limit === 1){
          return this.plantImgFileList.length === 0
        }
        return true
      },
      // 多图片上传的时候删除图片回调
      handleRemove(file, fileList) {
        this.plantImgFileList = fileList
        this.$emit('delete',{fieldName:this.fieldName, files: this.plantImgFileList});
      },
      handlePictureCardPreview(file) {
        this.dialogImageUrl = file.url;
        this.dialogVisible = true;
      },
      //修改组件宽高
      resetUploadSize(){
        if(this.size === 148) return;//默认148，无需更新样式
        const uploadEl = this.$refs.diyUploadImage.$el;
        let uploadPictureCard = uploadEl.querySelectorAll('.el-upload--picture-card')[0];
        uploadPictureCard.style.width = this.size + 'px';
        uploadPictureCard.style.height = this.size + 'px';
        uploadPictureCard.style.lineHeight = this.size + 'px';

        let imgList = uploadEl.querySelectorAll('.el-upload-list__item');
        for (let index = 0; index < imgList.length; index++) {
          const element = imgList[index];
          element.style.width = this.size + 'px';
          element.style.height = this.size + 'px';
        }
      },
      //手动上传文件到服务器
      submit(){
        this.$refs.diyUploadImage.submit();
      },
      //文件上传成功回调
      onSuccess(response, file, fileList){
        console.log(response, file, fileList)
        this.$emit('success' , {response, fieldName:this.fieldName})
      },
      //文件上传失败回调
      onError(err, file, fileList){
        console.log(err, file, fileList)
        this.$emit('error' , {err, file, fileList})
        // console.log(this.plantImgFileList,"plantImgFileList")
      },
      //覆盖请求
      async httpRequest(a,b,c){
        // console.log('httpRequest',a,b,c);
        let response = await uploadImg(resetDataType({ ...{file:a.file}, ...this.data }, 'formData'));
        this.$emit('httpRequestSuccess' , {...response.data, ...{fieldName:this.fieldName}})
       
      },
      elImageLoad(e,f){
        console.log('图片加载成功',e,f)
      }
      
    },
    destroyed(){},
    beforeRouteLeave(to, from, next){
      next();
      //   TODO
    },
 }
</script>

<style lang="scss" scoped>
  .el-upload__tip {
    line-height: 1.2;
  }
 .diy-preview-upload-box{
    position: relative;   
    width: 100px;
    height: 100px; 
    border-radius: 6px;
    border:1px solid #ddd;
    .diy-preview-upload-box-delete{
      position: absolute;
      top:-5%;
      z-index: 100;
      right:-5%;
      cursor: pointer;
      span{
        color: #fff;
        background-color: #606266;
        display: inline-block;
        width: 24px;
        height: 24px;
        line-height: 24px;
        text-align: center;
        border-radius: 50%;
      }
    }
    .diy-preview-upload-box-tool{
      position: absolute;
      top:0%;
      z-index: 100;
      background: transparent;
      color: transparent;
      width: 100%;
      height: 100%; 
      left: 0;
      cursor: pointer;
      border-radius: 6px;
    }
    .diy-preview-upload-box-tool:hover{
      background: rgba(0, 0, 0, 0.5);
      color: #fff;
    }
  }
 
</style>