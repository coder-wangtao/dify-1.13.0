// 使用 后端接口契约（Contract），在前端自动生成调用方法，并保证类型安全，类似于 RPC。
import { oc } from '@orpc/contract'

export const base = oc.$route({ inputStructure: 'detailed' })
