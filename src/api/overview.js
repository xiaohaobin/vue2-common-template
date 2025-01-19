import request from '@/utils/request'

const baseURL = 'plant/overview'

// 总览数据和卡片信息
export function getOverview(data) {
  return request({
    url: `${baseURL}/data`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
    }
  })
}

// 获取天气数据
export function getWeatherData(data) {
  return request({
    url: `system/weather/data`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
    }
  })
}

// 光伏发电日数据
export function pvCardDetailDay(data) {
  return request({
    url: `${baseURL}/pvCardDetail/day`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
// 光伏发电月数据
export function pvCardDetailMonth(data) {
  return request({
    url: `${baseURL}/pvCardDetail/month`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
// 光伏发电年数据
export function pvCardDetailYear(data) {
  return request({
    url: `${baseURL}/pvCardDetail/year`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 光伏发电总数据
export function pvCardDetailTotal(data) {
  return request({
    url: `${baseURL}/pvCardDetail/total`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}



// 电池数据日数据
export function batteryCardDetailDay(data) {
  return request({
    url: `${baseURL}/batteryCardDetail/day`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 电池数据月数据
export function batteryCardDetailMonth(data) {
  return request({
    url: `${baseURL}/batteryCardDetail/month`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 电池数据年数据
export function batteryCardDetailYear(data) {
  return request({
    url: `${baseURL}/batteryCardDetail/year`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 电池数据总数据
export function batteryCardDetailTotal(data) {
  return request({
    url: `${baseURL}/batteryCardDetail/total`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}



// 负载日数据
export function payLodCardDetailDay(data) {
  return request({
    url: `${baseURL}/payLodCardDetail/day`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 负载月数据
export function payLodCardDetailMonth(data) {
  return request({
    url: `${baseURL}/payLodCardDetail/month`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 负载年数据
export function payLodCardDetailYear(data) {
  return request({
    url: `${baseURL}/payLodCardDetail/year`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 负载总数据
export function payLodCardDetailTotal(data) {
  return request({
    url: `${baseURL}/payLodCardDetail/total`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 电网数据日数据
export function gridCardDetailDay(data) {
  return request({
    url: `${baseURL}/gridCardDetail/day`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 电网数据月数据
export function gridCardDetailMonth(data) {
  return request({
    url: `${baseURL}/gridCardDetail/month`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 电网数据年数据
export function gridCardDetailYear(data) {
  return request({
    url: `${baseURL}/gridCardDetail/year`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 电网数据总数据
export function gridCardDetailTotal(data) {
  return request({
    url: `${baseURL}/gridCardDetail/total`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 参数比较
export function paramCompareDevice(data) {
  return request({
    url: `${baseURL}/paramCompareDevice`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8'
    }
  })
}



// 参数比较-日
export function paramCompareChartDay(data) {
  return request({
    url: `${baseURL}/paramCompare/day`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 参数比较-月
export function paramCompareChartMonth(data) {
  return request({
    url: `${baseURL}/paramCompare/month`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 参数比较-年
export function paramCompareChartYear(data) {
  return request({
    url: `${baseURL}/paramCompare/year`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 参数比较-总
export function paramCompareChartTotal(data) {
  return request({
    url: `${baseURL}/paramCompare/total`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 根据设备类型获取参数比较的key
export function paramCompareKey(data) {
  return request({
    url: `${baseURL}/paramCompareKey`,
    method: 'get',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 收益日柱状图
export function inComeCard(data) {
  return request({
    url: `${baseURL}/inComeCard/day`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}


// 光伏发电系统产出月百分比图表
export function systemOutputPercentageDay(data) {
  return request({
    url: `${baseURL}/systemOutputPercentage/day`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 光伏发电系统产出年百分比图表
export function systemOutputPercentageMonth(data) {
  return request({
    url: `${baseURL}/systemOutputPercentage/month`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 光伏发电系统产出总百分比图表
export function systemOutputPercentageYear(data) {
  return request({
    url: `${baseURL}/systemOutputPercentage/year`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 光伏发电系统产出总百分比图表
export function systemOutputPercentageTotal(data) {
  return request({
    url: `${baseURL}/systemOutputPercentage/total`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 负载消耗日百分比图表
export function payLoadConsumptionPercentageDay(data) {
  return request({
    url: `${baseURL}/payLoadConsumptionPercentage/day`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
// 负载消耗月百分比图表
export function payLoadConsumptionPercentageMonth(data) {
  return request({
    url: `${baseURL}/payLoadConsumptionPercentage/month`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
// 负载消耗年百分比图表
export function payLoadConsumptionPercentageYear(data) {
  return request({
    url: `${baseURL}/payLoadConsumptionPercentage/year`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}

// 负载消耗总百分比图表
export function payLoadConsumptionPercentageTotal(data) {
  return request({
    url: `${baseURL}/payLoadConsumptionPercentage/total`,
    method: 'post',
    data,
    headers: {
      'Content-Type': 'application/json;charset=UTF-8'
    }
  })
}
