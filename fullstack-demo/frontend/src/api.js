import axios from 'axios'

// 创建 axios 实例
const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

// 获取所有用户
export const getAllUsers = () => api.get('/users')

// 获取单个用户
export const getUserById = (id) => api.get(`/users/${id}`)

// 创建用户
export const createUser = (user) => api.post('/users', user)

// 更新用户
export const updateUser = (id, user) => api.put(`/users/${id}`, user)

// 删除用户
export const deleteUser = (id) => api.delete(`/users/${id}`)

// 健康检查
export const healthCheck = () => api.get('/users/health')

export default api