<template>
  <div>
    <el-tabs type="card" @tab-click="handleClick">
      <el-tab-pane
        v-for="(item,index) in weekOptions"
        :label="item.name"
      >
        <div v-for="(subItem,subIndex) in item.times" style="margin-bottom: 1rem;">
          <el-time-select
            placeholder="Start time"
            v-model="subItem.startTime"
            :picker-options="{
              start: '08:30',
              step: '00:15',
              end: '18:30',
              // minTime: item.times[subIndex-1]?.endTime
            }"
          >
          </el-time-select>
          <el-time-select
            placeholder="End time"
            v-model="subItem.endTime"
            :picker-options="{
              start: '08:30',
              step: '00:15',
              end: '18:30',
              minTime: subItem.startTime
            }"
          >
          </el-time-select>
        </div>
        <el-button type="primary" @click="addTime(index)">添加</el-button>
        <el-button type="primary" @click="getTime()">获取值</el-button>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
<script>
export default {
  name: 'normalTable',
  data() {
    return {
      // weekOptions: ['周一','周二','周三','周四','周五','周六','周日'],
      weekOptions: [
        {
          name: "周一",

          times: [
            {
              startTime: '', endTime: ''
            }
          ]
        },
        {
          name: "周二",
          times: [
            {
              startTime: '', endTime: ''
            }
          ]
        },
        {
          name: "周三",
          times: [
            {
              startTime: '', endTime: ''
            }
          ]
        },
        {
          name: "周四",
          times: [
            {
              startTime: '', endTime: ''
            }
          ]
        },
        {
          name: "周五",
          times: [
            {
              startTime: '', endTime: ''
            }
          ]
        },
        {
          name: "周六",
          times: [
            {
              startTime: '', endTime: ''
            }
          ]
        },
        {
          name: "周日",
          times: [
            {
              startTime: '', endTime: ''
            }
          ]
        }
      ],
    };
  },
  methods: {
    addTime(index) {
      this.weekOptions[index].times.push({
        startTime: '', endTime: ''
      })
    },
    getTime(){
      console.log(this.weekOptions)
    },
    handleClick() {
    }
  }
};
</script>
<style>
th.column-money,
td.column-money {
  text-align: right !important;
}
</style>
