<template>
  <div>
    <span v-text-html>{{msg}}</span>
  </div>
</template>

<script>
export default {
  name: "DirectiveDemo",
  data(){
    return{
      msg:''
    }
  },
  methods: {
    getChinese(strValue) {
      if (strValue != null && strValue !== "") {
        const reg = /[\u4e00-\u9fa5]/g;
        return strValue.match(reg).join("");
      } else
        return "";
    }
  },
  created() {
    this.msg=`sdfasdfasdf<img src="https://wlypublic.oss-cn-beijing.aliyuncs.com/image/2020-02/1581410762094.png"/>sdfasdfasdfasdf`
  }
}
</script>

<style scoped>

</style>
