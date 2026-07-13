export type GcoinProductStatus = 'on_sale' | 'sold_out'

export type GcoinProduct = {
  id: string
  name: string
  gcoinAmount: number
  salePrice: number
  listPrice: number | null
  description: string | null
  imageUrl: string | null
  sortOrder: number
  purchaseCount: number
  status: GcoinProductStatus
  createdAt: string
  updatedAt: string
}
