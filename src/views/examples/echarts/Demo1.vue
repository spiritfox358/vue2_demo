<template>
  <div id="main" class="" style="width: 100%;height: 60vh;"></div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: "Demo1",
  created() {
    setTimeout(() => {
      this.getEcharts()
    }, 1000)
  },
  methods: {
    getEcharts() {
      const myChart = echarts.init(document.getElementById('main'));
      myChart.setOption({
        title: {
          text: 'ECharts Getting Started Example'
        },
        tooltip: {},
        xAxis: {
          data: ['shirt', 'cardigan', 'chiffon', 'pants', 'heels', 'socks']
        },
        yAxis: {},
        series: [
          {
            name: 'sales',
            type: 'bar',
            data: [5, 20, 36, 10, 10, 20]
          }
        ]
      });
    },
  }
}
</script>

<style scoped>

</style>
