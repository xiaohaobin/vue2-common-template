const sha256 = require('crypto-js/sha256');

// 判断属性是否在要忽略的列表中
function isIgnoredAttribute(attributeName, ignoredAttributes) {
    return ignoredAttributes.some(ignoredAttr => {
        // 支持通配符 '*'，如果匹配，则认为是要忽略的属性
        return ignoredAttr.test(attributeName);
    });
}

export default {
    mounted() {
        try {
            const element = this.$el instanceof Element ? this.$el : null;
            if (!element || !element.getAttribute("data-test-id")) {

                const json = {
                    tagName: element.tagName,
                    attributes: {},
                    textContent: element.textContent
                };
                const ignoredAttributes = [/data-.*/]; // 要忽略的属性列表，支持通配符 '*'
                // const ignoredAttributes = [];
                Array.from(element.attributes).forEach(attr => {

                    const name = attr.name;
                    const value = attr.value;
                    // 判断该属性是否在要忽略的列表中，如果在则不添加到哈希属性对象中
                    if (!isIgnoredAttribute(name, ignoredAttributes)) {
                        json.attributes[name] = value;
                    }

                });
                // 将 Element 元素转换为字符串
                const elementString = JSON.stringify(json);

                // 计算字符串的哈希值
                const hash = sha256(elementString);
                const testId = "test-id-" + hash;
                element.setAttribute("data-test-id", testId);
            }
        } catch (error) {
            // 处理错误的逻辑
            // console.log("元素获取失败，跳过", error);
        }
    }
};