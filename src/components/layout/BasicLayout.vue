<template>
  <a-layout id='components-layout-demo-top-side-2'>
    <a-layout-header class='header'>
      <div class='logo'>Vue2 Demo项目</div>
      <a-menu
          theme='dark'
          mode='horizontal'
          :selectedKeys="topSelectedKeys"
          :openKeys.sync="topSelectedKeys"
          :style="{ lineHeight: '64px' }"
          @click="handleChangeTopMenu"
      >
        <a-menu-item
            v-for='(top,topIndex) in topMenus'
            :key='top.path'>
          {{ top.meta.title }}
        </a-menu-item>
      </a-menu>
    </a-layout-header>
    <a-layout>
      <a-layout-sider width='200' style='background: #fff'>
        <a-menu
            :selectedKeys="leftSelectedKeys"
            :openKeys.sync="leftOpenKeys"
            mode='inline'
            theme='light'
            :inline-collapsed='collapsed'
            @click="handleChangeLeftMenu"
        >
          <template v-for='item in leftMenus'>
            <a-menu-item v-if='!item.children' :key='item.path'>
              <router-link :to='item.path'>
                <a-icon type='pie-chart'/>
                <span>{{ item.meta.title }}</span>
              </router-link>
            </a-menu-item>
            <sub-menu v-else :key='item.key' :menu-info='item'/>
          </template>
        </a-menu>
      </a-layout-sider>
      <a-layout style='padding: 0;'>
        <a-breadcrumb style='margin: 16px 0;display: none;'>
          <a-breadcrumb-item>Home</a-breadcrumb-item>
          <a-breadcrumb-item>List</a-breadcrumb-item>
          <a-breadcrumb-item>App</a-breadcrumb-item>
        </a-breadcrumb>
        <a-layout-content
            :style="{ background: '#fff', margin: 0, minHeight: '280px' }"
        >
          <router-view/>
        </a-layout-content>
      </a-layout>
    </a-layout>
  </a-layout>
</template>
<script>
import router, {routes} from '@/router'
import SubMenu from '@/components/menu/SubMenu'
import ConstantPool from "@/pool/ConstantPool";

export default {
  components: {SubMenu},
  data() {
    return {
      collapsed: false,
      topSelectedKeys: [routes[0].children[0].path],
      leftSelectedKeys: [],
      leftOpenKeys: [],
      topMenus: routes[0].children,
      leftMenus: []
    }
  },
  watch: {
    '$route'(to, from) {
      // Put your logic here...
      // this.updateMenu(to)
      // console.log(to)
      // console.log(from)
    }
  },
  created() {
    this.updateMenu(router.history.current)
  },
  methods: {
    updateMenu(r) {
      const routerArray = r.matched
      this.topSelectedKeys = [routerArray[1].path]
      this.handleChangeTopMenu({
        key: this.topSelectedKeys[0]
      }, ConstantPool.eventType.automatic)
    },
    handleChangeTopMenu({item, key, keyPath}, eventType) {
      this.topSelectedKeys = [key]
      const children = this.topMenus.filter(item => item.path === key)[0].children
      if (children) {
        this.leftMenus = children
        if (eventType === ConstantPool.eventType.automatic) {
          this.$router.push(this.$route.path)
          this.leftSelectedKeys = [this.$route.path]
          this.leftOpenKeys = this.$route.matched.map(item => item.path)
        } else {
          this.$router.push(this.leftMenus[0].path)
          this.leftSelectedKeys = [this.leftMenus[0].path]
        }
      } else {
        if (!keyPath) return
        this.$router.push(keyPath[0])
        this.leftMenus = []
      }
    },
    handleChangeLeftMenu({item, key, keyPath}) {
      this.leftSelectedKeys = [key]
      // this.$router.push(key)
    },
  }
}
</script>

<style lang="less" scoped>
#components-layout-demo-top-side-2 .logo {
  width: 120px;
  height: 31px;
  background: rgba(255, 255, 255, 0.2);
  margin: 16px 28px 16px 0;
  color: white;
  /*float: left;*/
  line-height: 2rem;
}

.header {
  display: flex;
}
:deep(.ant-menu-item), :deep(.ant-menu-submenu){
  text-align: left;
}
</style>