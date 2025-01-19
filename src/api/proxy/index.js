import {
    ProxyRequest
  } from '@/utils/proxyApi.js';
 
 //请求正则所有列表
 export const getRegularListApi = data => ProxyRequest('shineServer/test.json', data, { type: 'get' });
 //请求正则分页列表
 export const getPlantListTitle = data => ProxyRequest('index/getPlantListTitle', data, { type: 'POST' });//index/getPlantListTitle

  //请求正则分页列表
//   export const getRegularListApiByPage = data => ProxyRequest('regular/list', data, { type: 'POST' });


 //正则删除
 export const delRegular = data => ProxyRequest('regular/delRegular', data, { type: 'POST' });
 //正则新增
 export const addRegular = data => ProxyRequest('regular/addRegular', data, { type: 'POST' });
 //正则编辑
 export const updateRegular = data => ProxyRequest('regular/updateRegular', data, { type: 'POST' });


 //请求字段所有列表
 export const getFieldListApi = data => ProxyRequest('field/allList', data, { type: 'POST' });
 //请求字段分页列表
 export const getFieldListApiByPage = data => ProxyRequest('field/list', data, { type: 'POST' });
 
   // 请求数据库表列表
 export const getDatabaseTableList = data => ProxyRequest('field/databaseTableList', data, { type: 'POST' });  
 //字段删除
 export const delField = data => ProxyRequest('field/delField', data, { type: 'POST' });
 //字段新增
 export const addField = data => ProxyRequest('field/addField', data, { type: 'POST' });
 //字段编辑
 export const updateField = data => ProxyRequest('field/updateTemplate', data, { type: 'POST' });


 //请求模板分页列表
 export const getTemplateListApiByPage = data => ProxyRequest('template/list', data, { type: 'POST' });
 //模板删除
 export const delTemplate = data => ProxyRequest('template/delTemplate', data, { type: 'POST' });
 //模板新增
 export const addTemplate = data => ProxyRequest('template/addTemplate', data, { type: 'POST' });
 //模板编辑
 export const updateTemplate = data => ProxyRequest('template/updateTemplate', data, { type: 'POST' });


 //请求公共API所有列表
 export const getCommonAPIListApi = data => ProxyRequest('commonAPI/allList', data, { type: 'POST' });
 //请求公共API分页列表
 export const getCommonAPIListApiByPage = data => ProxyRequest('commonAPI/list', data, { type: 'POST' });  
 //公共API删除
 export const delCommonAPI = data => ProxyRequest('commonAPI/delCommonAPI', data, { type: 'POST' });
 //公共API新增
 export const addCommonAPI = data => ProxyRequest('commonAPI/addCommonAPI', data, { type: 'POST' });
 //公共API编辑
 export const updateCommonAPI = data => ProxyRequest('commonAPI/updateCommonAPI', data, { type: 'POST' });


 //无需验证的公共接口
 //请求国家列表
 export const getCountryListApi = data => ProxyRequest('common/country', data, { type: 'POST', noVerify: true});

 //请求城市列表
 export const getCityListApi = data => ProxyRequest('common/city', data, { type: 'POST', noVerify: true});
