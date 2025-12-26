import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'

const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location) {
  return originalPush.call(this, location).catch(err => err)
}
Vue.use(VueRouter)

export const routes = [
  {
    path: '/',
    name: 'home',
    redirect: '/multipleLineText',
    // component: () => import('@/components/layout/BasicLayout2'),
    component: () => import('@/components/layout/BasicLayout'),
    meta: {title: 'home', icon: 'home', permission: ['dashboard']},
    children: [
      {
        path: '/css',
        name: 'css',
        component: () => import('@/components/layout/RouteView'),
        meta: {title: 'CSS', icon: 'css', permission: ['dashboard']},
        children: [
          {
            path: '/multipleLineText',
            name: 'multipleLineText',
            component: () => import(/* webpackChunkName: "about" */ '@/views/examples/css/MultipleLineTextEllipsis.vue'),
            meta: {title: '多行文本溢出', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
          {
            path: '/hexagonDemo',
            name: 'hexagonDemo',
            component: () => import(/* webpackChunkName: "about" */ '@/views/examples/css/HexagonDemo.vue'),
            meta: {title: '六边形', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
          {
            path: '/hexagonDemo2',
            name: 'hexagonDemo2',
            component: () => import(/* webpackChunkName: "about" */ '@/views/examples/css/HexagonDemo2.vue'),
            meta: {title: '六边形2', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
          {
            path: '/hexagonDemo3',
            name: 'hexagonDemo3',
            component: () => import(/* webpackChunkName: "about" */ '@/views/examples/css/HexagonDemo3.vue'),
            meta: {title: '六边形3', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
          {
            path: '/hexagonDemo4',
            name: 'hexagonDemo4',
            component: () => import(/* webpackChunkName: "about" */ '@/views/examples/css/HexagonDemo4.vue'),
            meta: {title: '六边形4', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
          {
            path: '/hexagonDemo5',
            name: 'hexagonDemo5',
            component: () => import(/* webpackChunkName: "about" */ '@/views/Test1.vue'),
            meta: {title: '时间', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
        ]
      },
      {
        path: '/echarts',
        name: 'echarts',
        component: () => import('@/components/layout/RouteView'),
        meta: {title: 'Echarts', icon: 'echarts', permission: ['dashboard']},
        children: [
          {
            path: '/demo1',
            name: 'demo1',
            component: () => import(/* webpackChunkName: "about" */ '@/views/examples/echarts/Demo1.vue'),
            meta: {title: 'Demo1', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
          {
            path: '/demo2',
            name: 'demo2',
            component: () => import('@/components/layout/RouteView'),
            meta: {title: 'Demo2', icon: 'home', permission: ['dashboard'], keepAlive: false},
            children: [
              {
                path: '/demo2-1',
                name: 'demo2-1',
                component: () => import(/* webpackChunkName: "about" */ '@/views/examples/echarts/Demo1.vue'),
                meta: {title: 'demo2-1', icon: 'home', permission: ['dashboard'], keepAlive: false}
              }
            ]
          },
        ]
      },
      {
        path: '/directive',
        name: 'CustomDirective',
        component: () => import('@/components/layout/RouteView'),
        meta: {title: 'JS', icon: 'echarts', permission: ['dashboard']},
        children: [
          {
            path: '/textHandle',
            name: 'textHandle',
            component: () => import(/* webpackChunkName: "about" */ '@/views/examples/text/TextHandle.vue'),
            meta: {title: '抽取汉字', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
          {
            path: '/htmlDirective',
            name: 'htmlDirective',
            component: () => import('@/views/examples/text/DirectiveDemo.vue'),
            meta: {title: 'html指令', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
          {
            path: '/mavonEditor',
            name: 'mavonEditor',
            component: () => import('@/views/examples/text/mavonEditor.vue'),
            meta: {title: 'Rich Text', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
        ]
      },
      {
        path: '/table',
        name: 'table',
        component: () => import('@/components/layout/RouteView'),
        meta: {title: 'Table', icon: 'echarts', permission: ['dashboard']},
        children: [
          {
            path: '/normal',
            name: 'normal',
            component: () => import(/* webpackChunkName: "about" */ '@/views/table/normal.vue'),
            meta: {title: 'Normal', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
        ]
      },
      {
        path: '/tree',
        name: 'tree',
        component: () => import('@/components/layout/RouteView'),
        meta: {title: 'Tree', icon: 'echarts', permission: ['tree']},
        children: [
          {
            path: '/normal',
            name: 'normal',
            component: () => import(/* webpackChunkName: "about" */ '@/views/tree/left-tree.vue'),
            meta: {title: 'Normal', icon: 'home', permission: ['dashboard'], keepAlive: false},
          },
        ]
      },
    ]
  },
  // {
  //   path: '/about',
  //   name: 'about',
  //   // route level code-splitting
  //   // this generates a separate chunk (about.[hash].js) for this route
  //   // which is lazy-loaded when the route is visited.
  //   component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  // }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
