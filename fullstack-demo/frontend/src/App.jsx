import { useState, useEffect } from 'react'
import * as api from './api'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })

  // 获取用户列表
  const fetchUsers = async () => {
    setLoading(true)
    setError('')
    try {
      const response = await api.getAllUsers()
      setUsers(response.data)
    } catch (err) {
      setError('获取用户列表失败: ' + (err.response?.data?.error || err.message))
    } finally {
      setLoading(false)
    }
  }

  // 初始化加载
  useEffect(() => {
    fetchUsers()
  }, [])

  // 处理表单输入
  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // 提交表单
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      if (editingUser) {
        // 更新用户
        await api.updateUser(editingUser.id, formData)
      } else {
        // 创建用户
        await api.createUser(formData)
      }
      
      // 重置表单并刷新列表
      setFormData({ name: '', email: '', phone: '' })
      setEditingUser(null)
      setShowForm(false)
      fetchUsers()
    } catch (err) {
      setError('操作失败: ' + (err.response?.data?.error || err.message))
    } finally {
      setLoading(false)
    }
  }

  // 编辑用户
  const handleEdit = (user) => {
    setEditingUser(user)
    setFormData({ name: user.name, email: user.email, phone: user.phone })
    setShowForm(true)
  }

  // 删除用户
  const handleDelete = async (id) => {
    if (!confirm('确定要删除这个用户吗？')) return
    
    setLoading(true)
    setError('')
    try {
      await api.deleteUser(id)
      fetchUsers()
    } catch (err) {
      setError('删除失败: ' + (err.response?.data?.error || err.message))
    } finally {
      setLoading(false)
    }
  }

  // 取消编辑
  const handleCancel = () => {
    setFormData({ name: '', email: '', phone: '' })
    setEditingUser(null)
    setShowForm(false)
    setError('')
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🚀 全栈 Demo</h1>
        <p>Spring Boot + Node.js + React</p>
      </header>

      <main className="app-main">
        <div className="actions">
          <button 
            onClick={() => setShowForm(!showForm)} 
            className="btn btn-primary"
          >
            {showForm ? '取消' : '➕ 添加用户'}
          </button>
          <button 
            onClick={fetchUsers} 
            className="btn btn-secondary"
            disabled={loading}
          >
            🔄 刷新
          </button>
        </div>

        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {showForm && (
          <div className="user-form">
            <h2>{editingUser ? '编辑用户' : '新增用户'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">姓名：</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="请输入姓名"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">邮箱：</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="请输入邮箱"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="phone">电话：</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="请输入电话（可选）"
                />
              </div>
              
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn-success"
                  disabled={loading}
                >
                  {loading ? '提交中...' : '保存'}
                </button>
                <button 
                  type="button" 
                  onClick={handleCancel}
                  className="btn btn-secondary"
                >
                  取消
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="user-list">
          <h2>用户列表 ({users.length})</h2>
          
          {loading && users.length === 0 ? (
            <div className="loading">加载中...</div>
          ) : users.length === 0 ? (
            <div className="empty">暂无用户数据</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>姓名</th>
                  <th>邮箱</th>
                  <th>电话</th>
                  <th>操作</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone || '-'}</td>
                    <td>
                      <button 
                        onClick={() => handleEdit(user)}
                        className="btn btn-small btn-edit"
                      >
                        编辑
                      </button>
                      <button 
                        onClick={() => handleDelete(user.id)}
                        className="btn btn-small btn-delete"
                        disabled={loading}
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>前端：React + Vite | 后端：Spring Boot + H2</p>
      </footer>
    </div>
  )
}

export default App