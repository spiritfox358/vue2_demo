<template>
  <div>
    <div v-for="(item,i) in list" class="item">
      <h1 v-text-overflow class="title">{{ item.title }}</h1>
      <div style="display: flex;">
        <div><img :src="portrait" alt="" style="height: 5rem;width: 5rem;"/></div>
        <div v-text-overflow class="summary">{{ item.summary }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import portrait from '@/assets/1.jpg'
import StringTool from "@/tools/StringTool";

export default {
  name: 'MultipleLineTextEllipsis',
  data() {
    return {
      portrait: portrait,
      list: [
        {
          title:
            '11111企业管理 aa aa 企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理企业管理 ',
          summary:
            '11111AAA aaa企业管理是对企业生产经营aaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkaaa企业管理是对企业生产经营kkkkkk kkkk kkk WWWW WW2284848244284活动进行计划、组织、指挥、协调和控制等一系列活动的总称，是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观是社会化大生产的客观',
        }
      ],
    }
  },
  created() {
    StringTool.getURLParameter('access_token')
  }
}
</script>

<style scoped>
.item {
  /*width: 350px;*/
  padding: 20px;
  /*overflow: hidden;*/
  text-align: left;
  border: 1px solid black;
}

.title {
  font-size: 1.1rem;
  font-weight: bold;
  height: 25px;
  line-height: 25px;
  overflow: hidden;
}

.summary {
  height: 75px;
  line-height: 25px;
  overflow: hidden;
}
</style>
