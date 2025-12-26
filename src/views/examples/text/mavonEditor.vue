<template>
  <div>
    <mavon-editor
      ref='editor'
      v-model="value"
      :ishljs="true"
      @imgAdd="imgAdd"
      @imgDel="imgDel"
    />
  </div>
</template>

<script>

export default {
  name: "DirectiveDemo",

  data() {
    return {
      value: 'mavon-editor',
      imageArray: []
    }
  },
  methods: {
    imgAdd(pos, $file) {
      const formData = new FormData();
      formData.append('image', $file);
      this.img_file[pos] = $file;
      this.$http({
        url: '/api/edit/uploadimg',
        method: 'post',
        data: formData,
        headers: {'Content-Type': 'multipart/form-data'},
      }).then((res) => {
        let _res = res.data;
        // 第二步.将返回的url替换到文本原位置![...](0) -> ![...](url)
        this.$refs.editor.$img2Url(pos, _res.url);
      })
    },
    imgDel(pos) {
      delete this.imageArray[pos]
    },
  },
}
</script>

<style scoped>

</style>
