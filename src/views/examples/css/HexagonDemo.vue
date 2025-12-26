<template>
  <div class="out_box">
    <div class="hex hex-1 hex-gap">
      <div class="corner-1"></div>
      <div class="corner-2"></div>
    </div>
    <div class="hex hex-2">
      <a href="#"></a>
      <div class="corner-1"></div>
      <div class="corner-2"></div>
    </div>
    <div class="hex hex-3" v-for="item in list">
      <a href="#">asdfasdfasfd</a>
      <div class="corner-1"></div>
      <div class="corner-2"></div>
    </div>
  </div>
</template>

<script>
import portrait from '@/assets/1.jpg'
export default {
  name: 'HexagonDemo2',
  data() {
    return {
      list: new Array(10).fill(0)
    }
  },
  computed: {
    width() {
      return '210px' // you can define a width
    },
    height() {
      return (parseInt(this.width) / 1.74) + 'px'
    },
    marginTopBottom() {
      return parseInt(this.height) * 0.25 + parseInt(this.marginLeftRight) * 0.5 + 2 + 'px'
    },
    marginLeftRight() {
      return 10 + 'px'
    },
    lineHeight() {
      return parseInt(this.height) + 'px'
    }
  },
  created() {
    console.log(this.height)
    setTimeout(() => {
      this.arrange()
    }, 5)
    window.onresize = this.arrange
  },
  methods: {
    arrange() {
      let offsetTop = 0
      let lineIndex = 0
      document.querySelectorAll(".hex").forEach(item => {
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
    }
  }
}
</script>

<style lang="less" scoped>
.out_box {
  background: gray;
  padding-top: 3rem;
  width: 100%;
  height: calc(100vh - 64px);
}

/* HEXAGON STARTS HERE */
.hex {
  width: v-bind(width);
  height: v-bind(height);
  margin: v-bind(marginTopBottom) v-bind(marginLeftRight);
  background-color: #ccc;
  background-repeat: no-repeat;
  background-position: 50% 50%;
  -webkit-background-size: auto 173px;
  position: relative;
  float: left;
  text-align: center;
  zoom: 1;
  filter: drop-shadow(0 0 0.5rem red);
  /*filter: drop-shadow(16px 16px 20px red) invert(75%);*/
  /*box-shadow: 0 0 0 2em #F4AAB9, 0 0 0 4em #66CCFF;*/
  /*box-shadow: 0 0 3rem 2em red;*/
}

.hex.hex-gap {
  /*margin-left: 86px;*/
}

.hex a {
  display: block;
  width: 100%;
  height: 100%;
  color: white;
  font-size: 1.3rem;
  line-height: v-bind(lineHeight);
  /*text-indent: -9999em;*/
  position: absolute;
  top: 0;
  left: 0;
}

.hex .corner-1,
.hex .corner-2 {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: inherit;
  z-index: -2;
  overflow: hidden;
  -webkit-backface-visibility: hidden;
}

.hex .corner-1 {
  z-index: -1;
  -webkit-transform: rotate(60deg);
}

.hex .corner-2 {
  -webkit-transform: rotate(-60deg);
}

.hex .corner-1:before,
.hex .corner-2:before {
  width: 173px;
  height: 173px;
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  background: inherit;
  background-repeat: no-repeat;
  -webkit-backface-visibility: hidden;
}


.hex .corner-1:before {
  -webkit-transform: rotate(-60deg) translate(-87px, 0px);
  -webkit-transform-origin: 0 0;
}

.hex .corner-2:before {
  -webkit-transform: rotate(60deg) translate(-48px, -11px);
  bottom: 0;
}


/*=======================================================*/
.hex.hex-1 {
  background-image: url("@/assets/1.jpg");
}

.hex.hex-2 {
  background: #f5c53c;
}

.hex.hex-3 {
  background: #80b971;
}
</style>
