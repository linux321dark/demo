import { describe, it, expect, vi, beforeEach } from 'vitest'

const { mockClient, createConfig } = vi.hoisted(() => ({
  mockClient: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn()
  },
  createConfig: {}
}))

vi.mock('axios', () => ({
  default: {
    create: (config) => {
      Object.assign(createConfig, config)
      return mockClient
    }
  }
}))

import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  healthCheck
} from './api'

describe('api', () => {
  beforeEach(() => {
    Object.values(mockClient).forEach((fn) => fn.mockClear())
  })

  it('creates axios instance with /api baseURL and 10s timeout', () => {
    expect(createConfig).toEqual({
      baseURL: '/api',
      timeout: 10000,
      headers: { 'Content-Type': 'application/json' }
    })
  })

  it('gets all users', () => {
    getAllUsers()
    expect(mockClient.get).toHaveBeenCalledWith('/users')
  })

  it('gets a user by id', () => {
    getUserById(1)
    expect(mockClient.get).toHaveBeenCalledWith('/users/1')
  })

  it('creates a user', () => {
    const payload = { name: '张三', email: 'zs@example.com' }
    createUser(payload)
    expect(mockClient.post).toHaveBeenCalledWith('/users', payload)
  })

  it('updates a user', () => {
    const payload = { name: '李四', email: 'ls@example.com' }
    updateUser(2, payload)
    expect(mockClient.put).toHaveBeenCalledWith('/users/2', payload)
  })

  it('deletes a user', () => {
    deleteUser(3)
    expect(mockClient.delete).toHaveBeenCalledWith('/users/3')
  })

  it('checks health', () => {
    healthCheck()
    expect(mockClient.get).toHaveBeenCalledWith('/users/health')
  })
})
