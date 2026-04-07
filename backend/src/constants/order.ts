export const ORDER_STATUS = {
  pending: '待确认支付',
  confirmed: '已确认',
  completed: '已发货/已完成',
} as const

export const DELIVERY_METHOD = {
  delivery: 'delivery',
  pickup: 'pickup',
} as const
