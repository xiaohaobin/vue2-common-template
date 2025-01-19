import resize from './modules/resize.js'

const directivesList = {
  resize,
}

function install(Vue) {
  Object.keys(directivesList).forEach((key) => {
    Vue.directive(key, directivesList[key])
  })
}

export default install
