/**
 * @description ResizeObserver
 */
const weakMap = new WeakMap()
// observe监听
const observe = new ResizeObserver((entries) => {
  for (const entry of entries) {
    // 处理元素对应的回调
    const handler = weakMap.get(entry.target)
    if (handler) {
      const box = entry.borderBoxSize[0]
      handler({
        width: box.inlineSize,
        height: box.blockSize,
      })
    }
  }
})

export default {
  bind(el, binding) {
    // 将dom与回调的关系塞入weakMap
    weakMap.set(el, binding.value)
    // 监听el元素的变化
    observe.observe(el)
  },
  unbind(el) {
    // 取消监听
    observe.unobserve(el)
  },
}
