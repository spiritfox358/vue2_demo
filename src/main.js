import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import Antd from 'ant-design-vue';
import 'ant-design-vue/dist/antd.css';
import directives from './directives'
import mavonEditor from 'mavon-editor'
import 'mavon-editor/dist/css/index.css'

import ElementUI from 'element-ui';
import 'element-ui/lib/theme-chalk/index.css';

Vue.config.productionTip = false

Vue.use(mavonEditor)
Vue.use(Antd)
Vue.use(directives)
Vue.use(ElementUI);
router.addRoute({
  path: '/about',
  name: 'about',
  component: () => import(/* webpackChunkName: "about" */ './views/AboutView.vue')
})

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')


