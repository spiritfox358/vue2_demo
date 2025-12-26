<template>
  <div class="marketing">
    <div class="add-box-title flex-row-space-between">
      <div>{{ type === 'add' ? '添加商户' : '编辑商户' }}</div>
      <i class="el-icon-close" @click="goBack()"></i>
    </div>
    <div class="add-form">
      <el-form ref="addForm" :model="addForm" label-width="150px" size="small">
        <el-form-item label="商家分类：" prop="merchantShop.merchantCategoryId" :rules="rules.required">
          <el-cascader v-model="addForm.merchantShop.merchantCategoryId" :options="merchantType"
                       :props="props" filterable></el-cascader>
        </el-form-item>
        <el-form-item label="名称：" prop="name" :rules="rules.required">
          <el-input placeholder=" " v-model="addForm.name" style="color: #999999"></el-input>
        </el-form-item>
        <el-form-item label="商家封面图：" prop="merchantShop.coverPhoto" :rules="rules.required">
          <div class="upload-box">
            <el-upload action="#" size="mini" name="coverPhoto" list-type="picture-card"
                       :file-list="fileList.coverPhoto" :on-preview="handlePreview" :on-remove="handleRemove"
                       :http-request="upLoad" :limit="1">
              <i class="el-icon-plus"></i>
            </el-upload>
            <el-dialog :visible.sync="dialogVisible">
              <img width="100%" :src="dialogImageUrl" alt="">
            </el-dialog>
            <div class="notes-box">
              <p class='notes'>1、仅能上传1张</p>
              <p class='notes'>2、支持png、jpg、jpeg</p>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="商家店铺环境图：" prop="merchantShop.shopPhoto" :rules="rules.required">
          <div class="upload-box">
            <el-upload action="#" name="shopPhoto" list-type="picture-card" :file-list="fileList.shopPhoto"
                       :on-preview="handlePreview" :on-remove="handleRemove2" :http-request="upLoad">
              <i class="el-icon-plus"></i>
            </el-upload>
            <el-dialog :visible.sync="dialogVisible">
              <img width="100%" :src="dialogImageUrl" alt="">
            </el-dialog>
            <div class="notes-box">
              <p class='notes'>1、支持png、jpg、jpeg</p>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="商家LOGO：" prop="merchantShop.shopLogo" :rules="rules.required">
          <div class="upload-box">
            <el-upload action="#" size="mini" name="shopLogo" list-type="picture-card" :file-list="fileList.shopLogo"
                       :on-preview="handlePreview" :on-remove="handleRemove" :http-request="upLoad" :limit="1">
              <i class="el-icon-plus"></i>
            </el-upload>
            <el-dialog :visible.sync="dialogVisible">
              <img width="100%" :src="dialogImageUrl" alt="">
            </el-dialog>
            <div class="notes-box">
              <p class='notes'>1、仅能上传1张</p>
              <p class='notes'>2、支持png、jpg、jpeg</p>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="展示顺序：" prop="merchantShop.sort">
          <el-input placeholder=" " v-model="addForm.merchantShop.sort"
                    onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')"></el-input>
          <span style="color: #999999">&emsp;用于排序，数字越大越靠前</span>
        </el-form-item>
        <el-form-item label="商家地址：" prop="merchantShop.address" :rules="rules.required">
          <el-select v-model="province" placeholder="请选择省" filterable>
            <el-option v-for="item in provinceList" :key="item.id" :label="item.name" :value="item.name"
                       @click.native="getArea(item)">
            </el-option>
          </el-select>
          <el-select v-model="city" placeholder="请选择市" filterable>
            <el-option v-for="item in cityList" :key="item.id" :label="item.name" :value="item.name"
                       @click.native="getArea(item)">
            </el-option>
          </el-select>
          <el-select v-model="district" placeholder="请选择区/县" filterable>
            <el-option v-for="item in districtList" :key="item.id" :label="item.name" :value="item.name"
                       @click.native="getArea(item)">
            </el-option>
          </el-select>
          <el-input placeholder="详细地址" v-model="detailedAddress" style="color: #999999"
                    @change="addressCombination"></el-input>
        </el-form-item>
        <el-form-item label="营业时间：" prop="" :rules="rules.required">
          <el-radio-group @change="getchange" v-model="addForm.merchantShop.businessHoursVO.type">
            <el-radio :label="1">每天重复</el-radio>
            <el-radio :label="2">自定义</el-radio>
          </el-radio-group>
          <el-checkbox-group v-if="changetype==1" v-model="addForm.merchantShop.businessHoursVO.dayOfWeeks">
            <el-checkbox :label="1">周一</el-checkbox>
            <el-checkbox :label="2">周二</el-checkbox>
            <el-checkbox :label="3">周三</el-checkbox>
            <el-checkbox :label="4">周四</el-checkbox>
            <el-checkbox :label="5">周五</el-checkbox>
            <el-checkbox :label="6">周六</el-checkbox>
            <el-checkbox :label="7">周日</el-checkbox>
          </el-checkbox-group>
          <div v-if="changetype==1" v-for="(item,index) in addForm.merchantShop.businessHoursVO.hours" :key="index">
            <el-time-picker  v-model="item.startTime" value-format="HH:mm:ss" placeholder="">
            </el-time-picker>
            <span style="padding: 0 10px">至</span>
            <el-time-picker v-model="item.endTime" value-format="HH:mm:ss" placeholder="">
            </el-time-picker>
          </div>
          <el-tabs
              v-model="currentWeek"
              @tab-click="handleClick">
            <el-tab-pane
                v-for="w of weekOptions"
                :name="w"
                :label="w">
              <div v-for="(item,index) in addForm.merchantShop.businessHoursVO.businessHours">
                <el-time-picker  v-model="item.startTime" value-format="HH:mm:ss" placeholder="">
                </el-time-picker>
                <span style="padding: 0 10px">至</span>
                <el-time-picker v-model="item.endTime" value-format="HH:mm:ss" placeholder="">
                </el-time-picker>
              </div>
            </el-tab-pane>
          </el-tabs>
          <el-menu
              v-if="changetype==2"
                   :default-active="activeIndex"
                   class="el-menu-demo" mode="horizontal"
                   @select="handleSelect">
            <el-menu-item index="1">周一</el-menu-item>
            <el-menu-item index="2">周二</el-menu-item>
            <el-menu-item index="3">周三</el-menu-item>
            <el-menu-item index="4">周四</el-menu-item>
            <el-menu-item index="5">周五</el-menu-item>
            <el-menu-item index="6">周六</el-menu-item>
            <el-menu-item index="7">周日</el-menu-item>
          </el-menu>
          <div v-if="changetype==2"  >
              <div v-for="(item,index) in addForm.merchantShop.businessHoursVO.businessHours">
                   <el-time-picker  v-model="item.startTime" value-format="HH:mm:ss" placeholder="">
                   </el-time-picker>
                   <span style="padding: 0 10px">至</span>
                   <el-time-picker v-model="item.endTime" value-format="HH:mm:ss" placeholder="">
                   </el-time-picker>
              </div>
          </div>

          <el-button v-if="changetype==1" @click="addtime" type="primary">添加时间</el-button>
          <el-button v-if="changetype==2" @click="addtimeweek" type="primary">添加时间1</el-button>
        </el-form-item>
        <el-form-item label="联系人：" prop="linkman" :rules="rules.required">
          <el-input placeholder="" v-model="addForm.linkman" style="color: #999999"></el-input>
        </el-form-item>
        <el-form-item label="商家电话：" prop="phone" :rules="rules.required">
          <el-input placeholder="" v-model="addForm.phone" style="color: #999999"></el-input>
        </el-form-item>
        <el-form-item label="营业执照：" prop="businessLicensePhoto" :rules="rules.required">
          <div class="upload-box">
            <el-upload action="#" size="mini" name="businessLicensePhoto" list-type="picture-card"
                       :file-list="fileList.businessLicensePhoto"
                       :on-preview="handlePreview" :on-remove="handleRemove" :http-request="upLoad" :limit="1">
              <i class="el-icon-plus"></i>
            </el-upload>
            <el-dialog :visible.sync="dialogVisible">
              <img width="100%" :src="dialogImageUrl" alt="">
            </el-dialog>
            <div class="notes-box">
              <p class='notes'>1、仅能上传1张</p>
              <p class='notes'>2、支持png、jpg、jpeg</p>
            </div>
          </div>
        </el-form-item>

        <el-form-item label="签订合约：" >
          <div class="upload-box">
            <el-upload action="#" name="contractAttachment" list-type="picture-card" :file-list="fileList.contractAttachment"
                       :on-preview="handlePreview" :on-remove="handleRemove3" :http-request="upLoad">
              <i class="el-icon-plus"></i>
            </el-upload>
            <el-dialog :visible.sync="dialogVisible">
              <img width="100%" :src="dialogImageUrl" alt="">
            </el-dialog>
            <div class="notes-box">
              <p class='notes'>1、支持png、jpg、jpeg</p>
            </div>
          </div>
        </el-form-item>

        <el-form-item label="经营许可证：">
          <div class="upload-box">
            <el-upload action="#" size="mini" name="businessPermit" list-type="picture-card"
                       :file-list="fileList.businessPermit"
                       :on-preview="handlePreview" :on-remove="handleRemove" :http-request="upLoad" :limit="1">
              <i class="el-icon-plus"></i>
            </el-upload>
            <el-dialog :visible.sync="dialogVisible">
              <img width="100%" :src="dialogImageUrl" alt="">
            </el-dialog>
            <div class="notes-box">
              <p class='notes'>1、仅能上传1张</p>
              <p class='notes'>2、支持png、jpg、jpeg</p>
            </div>
          </div>
        </el-form-item>
        <el-form-item label="开户行：" prop="bankName">
          <el-input placeholder="" v-model="addForm.bankName" style="width: 300px"></el-input>
        </el-form-item>
        <el-form-item label="银行账号：" prop="bankAccount">
          <el-input placeholder="" v-model="addForm.bankAccount" style="width: 300px"></el-input>
        </el-form-item>
        <el-form-item label="是否参与积分活动：">
          <el-radio-group  v-model="addForm.merchantShop.pointState">
            <el-radio :label="0">是</el-radio>
            <el-radio :label="1">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="是否参与会员活动：">
          <el-radio-group  v-model="addForm.merchantShop.vipActivities">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="店铺商品分类名称：" :rules="rules.required">
          <el-button type='primary' size='mini' @click="addType">新增</el-button>
          <div class="table-content-box">
            <el-table :data="addForm.merchantShop.categoryList" ref="singleTable" size='mini' style="width: 100%" border
                      :header-cell-style="{background:'#F5F7FA',fontWeight:400}">
              <el-table-column prop="name" label="分类名称">
                <template slot-scope="scope">
                  <el-input placeholder="请输入分类名称" v-model="scope.row.name" size="mini"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="sort" label="排序" width="160">
                <template slot-scope="scope">
                  <el-input placeholder="请输入排序值" size="mini" v-model="scope.row.sort"
                            onkeyup="value=value.replace(/^(0+)|[^\d]+/g,'')" style="width: 135px"></el-input>
                </template>
              </el-table-column>
              <el-table-column prop="isEnable" label="状态" align="center" width="120">
                <template slot-scope="scope">
                  <div style="text-align: center">
                    <el-switch v-model="scope.row.isEnabled" @click="scope.row.isEnable=!scope.row.isEnable"
                               :active-value="1" :inactive-value="0"></el-switch>
                  </div>
                </template>
              </el-table-column>
              <el-table-column prop="data1" label="操作" width="120" align="center">
                <template slot-scope="scope">
                  <el-button size='mini' @click="deleteType(scope.$index)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button v-if="type==='add'" type="primary" @click="submitForm()">提交</el-button>
          <el-button v-else type="primary" @click="update()">提交</el-button>
        </el-form-item>

      </el-form>
    </div>
  </div>
</template>
<script>

export default {
  computed: {
    productList() {
    },
  },
  data() {
    return {
      srcList: [],
      imageUrl: "",
      activeIndex:'1',
      changetype:1,
      currentWeek:"周一",
      dialogImageUrl: "",
      dialogVisible: false,
      radioColor: '1',
      handleSelectnum:1,
      weekOptions:['周一','周二','周三','周四','周五','周六','周日',],
      addForm: {
        name: null,
        phone: null,//商家电话
        businessLicensePhoto: "",//营业执照
        businessPermit: "",//经营许可证
        contractAttachment:[],
        bankName: null,//开户行
        bankAccount: null,//银行账号
        linkman: null,//联系人
        city: null,
        areaCode: null,//区号
        customTimeOfWeek:{
          0:[
            {startTime:"",endTime:""}
          ],
          1:[
            {startTime:"",endTime:""}
          ],
          2:[
            {startTime:"",endTime:""}
          ]
        },
        merchantShop: {
          merchantCategoryId: null,//商家分类
          coverPhoto: "",//商家封面图
          pointState:null,
          vipActivities:false,
          shopPhoto: [],//商家店铺环境图
          shopLogo: "",//商家LOGO
          address: null,//商家地址
          sort: 0,//展示顺序
          //营业时间
          businessHoursVO:{
            dayOfWeeks:[],
            hours:[],
            type:'1',
            businessHours:[
              {
                dayOfWeek:'',
                hours:[]
              }
            ]
          },
          categoryList: [{
            name: null,
            sort: 0,
            isEnabled: 1,
          }],


        },
      },
      merchantType: [], //商家类型
      props: {
        value: "id",
        label: "name",
        children: "children",
        disabled: 'disabled'
      },
      province: null,//省
      city: null,//市
      district: null,//区
      detailedAddress: null,//详细地址
      provinceList: [],//省
      cityList: [],//市
      districtList: [],//区
      parentId: 0,
      value: '',
      fileList: {
        coverPhoto: [],
        shopPhoto: [],
        shopLogo: [],
        businessLicensePhoto: [],
        businessPermit: [],
        contractAttachment:[],
      },
      form: {
        name: '',
        city: null,
        positionId: null,
        projectId: null,
        marketPlanBeginTime: null,
        ecId: null,
        marketPlanEndTime: null,
        // showState: null,
        weight: null,
        image: '',
        jumpType: null,
        jumpLink: null,
      },
      checkList: [],
      value1: null,
      tableData: [{
        name: null,
        sort: 0,
        isEnable: 1,
      }],
      shopInfo: {}
    };
  },
  components: {},
  created() {
    this.getMerchantCategory()
    this.getArea()
    if (this.$route.query.type && this.$route.query.type === 'edit') {
      this.getData()
    }
    this.type = this.$route.query.type
  },
  mounted() {
  },
  methods: {
    handleClick(){},
    addtime(){
      this.addForm.merchantShop.businessHoursVO.hours.push({
            startTime: "00:00:00",
            endTime: "24:00:00"
        }
      )
    },
    addtimeweek(){

      this.addForm.merchantShop.businessHoursVO.businessHours.hours.push({
        startTime: "00:00:00",
        endTime: "24:00:00"
      }
      )
    },
    getchange(e){
      this.changetype=e
      console.log(e)
    },
    handleSelect(e){
      this.handleSelectnum=e
      if(this.handleSelectnum==1){
        this.addForm.merchantShop.businessHoursVO.businessHours({
          dayOfWeek:1,
        })
      }
      console.log(e)
    },
    //获取商户信息，页面回显
    getData() {
      let merchantId = this.$route.query.merchantId
      getShopInfo(merchantId).then(res => {
        if (res.code === 'ok') {
          this.shopInfo = res.body
          Object.keys(this.addForm).forEach(key => {
            this.addForm[key] = res.body[key]
          })
          // 省市区回显
          this.city = res.body.city
          this.province = res.body.province
          this.district = res.body.area
          //详细地址，查详情返回的是详细地址，后面提交时候需要和省市区拼起来
          this.detailedAddress = res.body.merchantShop.address

          //获取市选项
          this.parentId=this.provinceList.find(item=>item.name===this.province).id
          this.getArea().then(() => {
            //获取区选项
            if (this.cityList.length > 0) {
              this.parentId = this.cityList.find(item => item.name === this.city).id;
              this.getArea();
            }
          });

          // 商家分类回显
          if (this.type === 'edit') {
            let selectedCategoryId = res.body.merchantShop.merchantCategoryId;
            // 找到对应的二级分类对象
            let selectedCategory = this.merchantType.find(category => category.children&&category.children.some(child => child.id === selectedCategoryId));
            // 将二级分类对象赋值给addForm.merchantShop.merchantCategoryId
            this.addForm.merchantShop.merchantCategoryId = [selectedCategory.id, selectedCategoryId];
          }

          //商家图片其他图片的回显
          this.originCategoryList = JSON.parse(JSON.stringify(res.body.merchantShop.categoryList))
          const fileMappings = {
            shopLogo: 'merchantShop.shopLogo',
            coverPhoto: 'merchantShop.coverPhoto',
            shopPhoto: 'merchantShop.shopPhoto',
            businessLicensePhoto: 'businessLicensePhoto',
            contractAttachment:'contractAttachment',
            businessPermit: 'businessPermit'
          };
          Object.keys(fileMappings).forEach(key => {
            const value = fileMappings[key];
            if (value.includes('.') && value.split('.')[1] === 'shopPhoto') {
              const nestedKeys = value.split('.');
              this.fileList[key] = res.body[nestedKeys[0]][nestedKeys[1]].map(item => ({url: item}));
            } else if (value.includes('.') && value.split('.')[1] !== 'shopPhoto') {
              const nestedKeys = value.split('.');
              this.fileList[key] = res.body[nestedKeys[0]][nestedKeys[1]] ? [{url: res.body[nestedKeys[0]][nestedKeys[1]]}] : [];
            } else {
              this.fileList[key] = res.body[value] ? [{url: res.body[value]}] : [];
            }
          });
        }
      })
    },
    async getArea(event) {
      // level 1 省 2 市 3 区
      if (event && event.level < 3) {
        this.parentId = event.id
        this.addressCombination()
      }
      if (event && event.level === 3) {
        this.addForm.areaCode = event.id
      }
      try{
        const res = await getArea({
          parentId: this.parentId,
        })
        if (res.body.length > 0 && res.body[0].level === 1) {
          this.provinceList = res.body
        } else if (res.body.length > 0 && res.body[0].level === 2) {
          this.cityList = res.body
        } else if (res.body.length > 0 && res.body[0].level === 3) {
          this.districtList = res.body
        }
      }catch (e) {
        this.$message.error('获取地区信息失败')
      }
    },
    //省市区详细地址合并
    addressCombination() {
      if (this.province && this.city && this.districtList && this.detailedAddress) {
        this.addForm.merchantShop.address = this.province + this.city + this.district + this.detailedAddress
      }
    },
    addType() {
      this.addForm.merchantShop.categoryList.push({
        name: null,
        sort: 0,
        isEnabled: 1,
      })
    },
    deleteType(index) {
      this.addForm.merchantShop.categoryList.splice(index, 1)
    },
    //获取商户分类列表
    async getMerchantCategory() {
      try {
        const res = await getMerchantCategory({
          pageNum: 1,
          pageSize: 1000,
        })
        this.merchantType = res.body.list
        this.merchantType.forEach(item => {
          item.disabled = !(item.children && item.children.length > 0)
        })
      } catch (e) {
        this.$message.error('获取商户分类失败')
      }
    },
    //添加商户
    submitForm() {
      console.log(this.addForm,"123s")
      // 检查地址信息是否填写完整
      if (!(this.province && this.city && this.district && this.detailedAddress)) {
        this.$message.error('请填写完整的地址信息')
        return
      }
      // 检查店铺分类名称是否填写完整
      if(this.addForm.merchantShop.categoryList!=null){
        for (const item of this.addForm.merchantShop.categoryList) {
          if (!item.name) {
            this.$message.error('请填写完整的店铺分类名称');
            return;
          }
        }
      }
      this.addForm.city = this.city
      this.$refs['addForm'].validate((valid) => {
        if (valid) {
          let param = JSON.parse(JSON.stringify(this.addForm))
          // param.contractAttachment=this.addForm.contractAttachme
          param.merchantShop.merchantCategoryId = param.merchantShop.merchantCategoryId[1]
          addMerchant(param).then((res) => {
            if (res.code === "ok") {
              this.$message({
                message: "添加成功",
                type: "success",
              });
              setTimeout(() => {
                this.$router.go(-1)
              }, 1000);
            } else {
              this.$message.success(res.message);
            }
          })
        }
      })
    },
    //编辑商户
    update() {
      console.log(this.addForm,"1223")
      // 检查地址信息是否填写完整
      if (!(this.province && this.city && this.district && this.detailedAddress)) {
        this.$message.error('请填写完整的地址信息')
        return
      }
      // 检查店铺分类名称是否填写完整
      for (const item of this.addForm.merchantShop.categoryList) {
        if (!item.name) {
          this.$message.error('请填写完整的店铺分类名称');
          return;
        }
      }
      this.addressCombination()
      this.addForm.city = this.city
      this.$refs['addForm'].validate((valid) => {
        if (valid) {
          let param = JSON.parse(JSON.stringify(this.addForm))
          param.merchantShop.merchantCategoryId = param.merchantShop.merchantCategoryId[1]
          delete param.merchantShop.categoryList
          //编辑商户的时候，需要把原来的分类列表和现在的分类列表做对比，找出删除的和新增的
          const categoryAddDTOList = this.addForm.merchantShop.categoryList
          //如果originCategoryList中有的，但是categoryList中没有的，就是删除的，把删除的id放到数组中
          const deleteCategoryIds = this.originCategoryList.filter(item => {
            return !categoryAddDTOList.some(e => e.id === item.id)
          }).map(item => item.id)
          const productCategoryRequest = {
            categoryAddDTOList: categoryAddDTOList,//编辑或者新增的分类
            deleteCategoryIds: deleteCategoryIds,//删除的分类id
            merchantShopId: this.shopInfo.merchantShop.id,//商户店铺id
          }
          param.merchantShop.productCategoryRequest = productCategoryRequest
          param.id = this.shopInfo.id
          editMerchant(param).then((res) => {
            if (res.code === "ok") {
              this.$message({
                message: "编辑成功",
                type: "success",
              });
              setTimeout(() => {
                this.$router.go(-1)
              }, 1000);
            } else {
              this.$message.success(res.message);
            }
          })
        }
      })
    },
    // 上传图片
    handlePreview() {

    }
    ,
    handleRemove(file,fileList) {
    },
    handleRemove2(file,fileList) {
      this.fileList.shopPhoto=fileList
      this.addForm.merchantShop.shopPhoto=this.fileList.shopPhoto.map(item=>item.url)
    },
    handleRemove3(file,fileList) {
      this.fileList.contractAttachment=fileList
      this.addForm.contractAttachment=this.fileList.contractAttachment.map(item=>item.url)
    },
    beforeUpload(file) {
      if (file.type.split("/")[0] != "image") {
        this.$message.error("文件格式不正确!");
        return false;
      }
    }
    ,
    upLoad(file) {
      let formData = new FormData();
      let key = file.filename;
      formData.append("file", file.file);
      formData.append("name", file.file.name);
      putFile(formData).then((res) => {
        if (res.code === "ok") {
          console.log(key)
          console.log(res,"23123")
          if (key === 'businessPermit' || key === 'businessLicensePhoto') {
            //营业执照、经营许可证
            this.addForm[key] = res.body;
            this.fileList[key] = [{url: res.body}];
          } else if (key === 'shopPhoto') {
            //店铺环境图
            this.addForm.merchantShop[key].push(res.body);
            this.fileList[key].push({url: res.body})
          }  else if (key === 'contractAttachment') {
            //签订合约
            // this.addForm[key]=res.body;
            if(this.addForm.contractAttachment==null){
              this.addForm.contractAttachment=[]
            }
            this.addForm.contractAttachment.push(res.body);
            this.fileList[key].push({url: res.body})
          }else {
            //店铺 logo 和封面图
            this.addForm.merchantShop[key] = res.body;
            this.fileList[key] = [{url: res.body}];
          }

        } else {
          this.$message.success(res.message);
        }
      });
      console.log()
    }
    ,
    goBack() {
      this.$router.go(-1)
    }
  },
};
</script>
<style scoped lang="less">

.add-box-title {
  border-bottom: 1px solid #cccccc;
  padding-bottom: 10px;
}

.add-form {
  padding: 30px 10px;

  .el-input {
    width: 220px;
  }

  .el-textarea {
    width: 300px;
  }
}

/deep/ .el-table th.el-table__cell {
  padding: 5px 0;
}

/deep/ .el-table__empty-block {
  display: none;
}

/deep/ .el-dialog__body {
  padding: 10px 20px;
}

.avatar {
  width: 178px;
  height: 178px;
  display: block;
}

:deep {
  .avatar-uploader .el-upload {
    border: 1px dashed #d9d9d9;
    border-radius: 6px;
    cursor: pointer;
    position: relative;
    overflow: hidden;
  }

  .avatar-uploader-icon {
    font-size: 28px;
    color: #8c939d;
    width: 130px;
    height: 130px;
    line-height: 130px;
    text-align: center;
  }

  .avatar {
    width: 130px;
    height: 130px;
    display: block;
  }

  .el-form-item {
    //margin-bottom: 20px;
  }

  .citySelect {
    .el-select {
      width: 100%;
    }

    .el-form-item__content {
      display: flex;

      .el-select {
        margin-right: 5px;

        &:last-child {
          margin-right: 0;
        }
      }
    }
  }

  .table-content-box {
    width: 650px;
    margin-top: 10px;
  }

  .upload-box {
    display: flex;
    align-items: center;

    .notes-box {
      margin-left: 20px;
    }
  }

}
</style>