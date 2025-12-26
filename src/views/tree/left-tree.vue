<template>
  <div>
    <a-input-search style="margin-bottom: 8px" placeholder="项目编号/名称" @change="onChange"/>
    <a-tree
      v-model:selectedKeys="selectedKeys"
      :expanded-keys="expandedKeys"
      :tree-data="treeData"
      @expand="onExpand"
    />
  </div>

</template>

<script>

export default {
  data() {
    return {
      selectedKeys: ['2'],
      expandedKeys: ['0'],
      searchValue: '',
      treeData: [
        {
          title: '所有项目',
          key: '0',
          children: [
            {title: '国家体育场智能建筑集成系统建设项目', key: '2'},
            {title: '宿迁市中医院南院改建项目智能化施工EPC项目', key: '3'},
            {title: '白天鹅宾馆更新改造第一期工程装饰装修施工专业承包3标段', key: '4'},
            {title: '朝阳区奥体南区OS-02地块综合发展工程', key: '5'},
            {title: '黄山纳尼亚小镇五星级酒店消防工程', key: '6'},
            {title: '浙江省台州第一技师学院ppp项目', key: '7'},
            {title: '广西崇左饲料厂', key: '8'},
            {title: '酒泉城市建设一期工程', key: '9'},
            {title: '武汉天河机场南区项目一期工程', key: '11'},
            {title: '海城市中央商务区下水主管网工程项目', key: '12'},
            {title: '瑞安市中山东路延伸段和长汀路（西河路—东环线）道路建设项目', key: '13'},
          ]
        }]
    };
  },
  methods: {
    onExpand(expandedKeys) {
      this.expandedKeys = expandedKeys;
    },
    onChange(e) {
      const value = e.target.value;
      console.info('***输入的值***', value)
      console.info('***treeData***', this.treeData)
      const tempTreeData = [...this.treeData]
      const resultTreeData = this.filterTreeList(value, this.treeData)
      console.info('***深拷贝***', tempTreeData)
      console.info('***处理后的数组***', resultTreeData)
      console.info('***treeData***', this.treeData)
      // this.treeData = tempTreeData
      // console.info('***最终的结果***', this.treeData)
    },
    filterTreeList(value, treeList, saveList = [], key = 'title') {
      JSON.parse(JSON.stringify(treeList)).forEach(item => {
        if (item[key].indexOf(value) > -1) {
          saveList.push(item)
        } else if (item.children && item.children.length > 0) {
          const _reData = this.filterTreeList(value, item.children, [], key)
          if (_reData && _reData.length > 0) {
            saveList.push({
              ...item,
              children: _reData
            })
          }
        }
      })
      return saveList
    }
  }
};
</script>
<style lang="less" scoped>
.app-link-icon {
  color: #69c0ff;
  font-size: 30px;
  margin: 6px 0 10px 0;
}
</style>
