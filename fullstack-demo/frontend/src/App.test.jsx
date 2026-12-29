import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import App from './App'

const mocks = vi.hoisted(() => ({
  getAllUsers: vi.fn(),
  createUser: vi.fn(),
  updateUser: vi.fn(),
  deleteUser: vi.fn()
}))

vi.mock('./api', () => mocks)

describe('App', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mocks.getAllUsers.mockResolvedValue({ data: [] })
  })

  it('renders header and empty state when no users', async () => {
    render(<App />)

    expect(screen.getByText('🚀 全栈 Demo')).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.getByText('暂无用户数据')).toBeInTheDocument()
    })
    expect(mocks.getAllUsers).toHaveBeenCalledTimes(1)
  })

  it('renders user list returned by api', async () => {
    mocks.getAllUsers.mockResolvedValue({
      data: [
        { id: 1, name: '张三', email: 'zs@example.com', phone: '13800138000' },
        { id: 2, name: '李四', email: 'ls@example.com', phone: '' }
      ]
    })

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText('用户列表 (2)')).toBeInTheDocument()
    })
    expect(screen.getByText('张三')).toBeInTheDocument()
    expect(screen.getByText('ls@example.com')).toBeInTheDocument()
    expect(screen.getByText('-')).toBeInTheDocument()
  })

  it('shows error message when loading users fails', async () => {
    mocks.getAllUsers.mockRejectedValue(new Error('Network error'))

    render(<App />)

    await waitFor(() => {
      expect(screen.getByText(/获取用户列表失败: Network error/)).toBeInTheDocument()
    })
  })
})
