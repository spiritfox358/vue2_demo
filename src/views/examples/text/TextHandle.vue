<template>
  <div class="column-item">

  </div>
</template>

<script>
export default {
  name: "TextHandle",

  methods: {
    getChinese(strValue) {
      if (strValue != null && strValue !== "") {
        const reg = /[\u4e00-\u9fa5]/g;
        return strValue.match(reg).join("");
      } else
        return "";
    }
  }
}
</script>

<style scoped>
.column-item::before {
  width:3px;
  height: 80%;
  background-image: linear-gradient(to bottom, #f1eded 0%, #ccc 50%, transparent 50%); /** toleft横向 to bottom纵向**/
  background-size: 2px 10px;
  background-repeat: repeat-y; /** x轴上的渐变 横向的虚线 **/
  position: absolute;
  content: '';
  top: 110px;
  left: 350px;
}
</style>
