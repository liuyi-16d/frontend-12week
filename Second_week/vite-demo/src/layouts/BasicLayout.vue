<template>
  <el-container class="layout">
    <!-- 左侧 -->
    <el-aside width="200px" class="aside">
      <div class="logo">后台管理</div>
      <el-menu :default-active="$route.path" router>
        <el-menu-item index="/dashboard">仪表盘</el-menu-item>
        <el-menu-item index="/user">用户列表</el-menu-item>
        <el-menu-item index="/demo">购物车 Demo</el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 右侧 -->
    <el-container>
      <el-header class="header">
        <span>👤 {{ username }}</span>
        <el-button link type="primary" @click="onLogout">退出登录</el-button>
      </el-header>
      <el-main>
        <RouterView />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import {getUser, removeToken } from '@/utils/auth'

const router = useRouter()
const username = ref(getUser() || '未登录')

function onLogout() {
  removeToken()
  ElMessage.success('已退出')
  router.push('/login')
}
</script>

<style scoped>
.layout { min-height: 100vh; }
.aside { background: #fff; border-right: 1px solid #e6e6e6; }
.logo { height: 60px; line-height: 60px; text-align: center; font-weight: 600; }
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e6e6e6;
  background: #fff;
}
</style>