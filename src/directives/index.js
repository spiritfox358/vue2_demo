import CssDirective from "@/directives/CssDirective";
import VMyHtml from "@/directives/VMyHtml";

const directives = {
  'text-overflow': CssDirective.textOverflow,
  'text-html': VMyHtml.VMyHtml,
}
export default (Vue) => {
  Object.keys(directives).forEach((key) => {
    Vue.directive(key, directives[key])
  })
}