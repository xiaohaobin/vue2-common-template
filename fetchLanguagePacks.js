const fs = require('fs');
const path = require('path');
const axios = require('axios');
const config = require('dotenv').config();

// 从环境变量获取 API 端点
const apiEndpoint = process.env.VUE_APP_API_URL;
if (!apiEndpoint) {
  console.error('请设置 VUE_APP_API_URL 环境变量。');
  process.exit(1);
}
console.log(`环境变量: ${apiEndpoint}`);

// 获取国际化语言包
async function fetchLanguagePack(language) {
  try {
    // 替换为实际的 API 端点以获取语言包
    const response = await axios.get(`${apiEndpoint}openapi/getOssI18n`)
    return response.data; // 假设返回的语言包是 JSON 格式
  } catch (error) {
    console.error(`获取 ${language} 语言包时出错:`, error);
    return null;
  }
}

// 保存国际化语言包
async function saveLanguagePack(language, data) {
  // 输出目录
  const outputDir = path.resolve(__dirname, 'src/i18n/data');
  const filePath = path.join(outputDir, `${language}.json`);

  // 如果输出目录不存在，则创建它
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  console.log(`已将 ${language} 语言包保存到 ${filePath}`);
}

// 处理国际化语言包
async function main() {
  const languages = ['i18n']; // 添加想要获取的语言(接口获取的是所有的词条)

  for (const language of languages) {
    const data = await fetchLanguagePack(language);
    if (data) {
      await saveLanguagePack(language, data);
    }
  }
}

main().catch(console.error);
