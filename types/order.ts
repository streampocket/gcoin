export type GcoinOrderStatus = 'pending' | 'approved' | 'rejected'

export type GcoinOrder = {
  id: string
  orderNo: string
  productId: string
  productName: string
  gcoinAmount: number | null
  salePrice: number
  quantity: number
  buyerPhone: string
  status: GcoinOrderStatus
  rejectReason: string | null
  approvedAt: string | null
  rejectedAt: string | null
  createdAt: string
  updatedAt: string
}
