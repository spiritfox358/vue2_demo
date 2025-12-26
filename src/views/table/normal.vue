<template>
  <normal-table
    :columns="columns"
    :slot-list="slotList"
  >
    <template v-slot:title="text">
      Header32323233
    </template>
  </normal-table>
</template>

<script>
import NormalTable from "@/views/examples/table/normal.vue";

const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    scopedSlots: {customRender: 'name'},
  },
  {
    title: 'Cash Assets',
    className: 'column-money',
    dataIndex: 'money',
  },
  {
    title: 'Address',
    dataIndex: 'address',
  },
]
const slotList = ['title']
export default {
  name: "normal",
  components: {NormalTable},
  data() {
    return {
      columns,
      slotList
    }
  }
}
</script>

<style scoped>

</style>