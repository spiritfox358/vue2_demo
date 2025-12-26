<template>
  <div style="height: 80vh;">
    <ul class="menu">
      <li
          class="menu-cell" @click="test('11111')"
          v-for="item in list"
      >
        <div class="menu-cell__title">111111</div>
      </li>
    </ul>
  </div>
</template>

<script>
export default {
  name: 'HexagonDemo2',
  data() {
    return {
      list: new Array(11).fill(0)
    }
  },
  computed:{
    width() {
      return '210px' // you can define a width
    },
    height() {
      return (parseInt(this.width) / 1.695) + 'px'
    },
    marginTopBottom() {
      return parseInt(this.height) * 0.25 + parseInt(this.marginLeftRight) * 0.5 + 2 + 'px'
    },
    marginLeftRight() {
      return 10 + 'px'
    },
  },
  mounted() {
  },
  watch: {},
  created() {
    setTimeout(() => {
      this.arrange()
    }, 5)
    window.onresize = this.arrange
  },
  methods: {
    arrange() {
      let offsetTop = 0
      let lineIndex = 0
      document.querySelectorAll(".menu-cell").forEach(item => {
        item.style.marginLeft = '5px'
        if (offsetTop !== item.offsetTop) {
          ++lineIndex
          if (lineIndex % 2 === 0) {
            console.log(parseInt(this.marginLeftRight))
            item.style.marginLeft = (parseInt(this.width) * 0.5 + parseInt(this.marginLeftRight) * 0.5) + 7 + 'px'
          }
        }
        offsetTop = item.offsetTop;
        // console.log(lineIndex)
        // console.log(item.offsetTop)
      })
    },
    test(val) {
      console.log(val)
    }
  }
}
</script>

<style lang="less" scoped>
*, *::before, *::after {
  box-sizing: border-box;
}

.menu {
  display: flex;
  flex-wrap: wrap;
  list-style: none;
  justify-content: flex-start;
  align-items: center;
  max-width: 1000px;
  margin: 0 auto;
  padding: 0;
  transform: translateY(34.375px);
}

.menu-cell {
  /*flex: 0;*/
  width: v-bind(width);
  height: v-bind(height);
  margin: v-bind(marginTopBottom) v-bind(marginLeftRight);
  position: relative;
  padding: 0.5em;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  //background: #0a7993;
  //z-index: 1;
}

.menu-cell::before {
  background: green;
  transform: scale(1.055);
}

.menu-cell::after {
  background: darkseagreen;
  opacity: 0.5;
  transition: opacity 350ms;
}

.menu-cell::before, .menu-cell::after {
  content: '';
}

.menu-cell:hover::before {
  background: #0a7993;
  transform: scale(1.055);
}

.menu-cell:hover::after {
  opacity: 0.2;
  transition: opacity 350ms;
}

.menu-cell__title {
  display: flex;
  justify-content: center;
  word-break: break-word;
  text-transform: uppercase;
  color: #fff;
  font-size: 1.35em;
  transition: opacity 350ms;
}

.menu-cell::before, .menu-cell::after {
  top: -50%;
  left: 0;
  width: 100%;
  height: 200%;
  display: block;
  position: absolute;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  z-index: -1;
}
</style>
