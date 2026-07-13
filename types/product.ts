export type GcoinProductStatus = 'on_sale' | 'sold_out'

export type GcoinProductCategory = 'gcoin' | 'item'

export type GcoinProduct = {
  id: string
  name: string
  category: GcoinProductCategory
  /** 지코인 상품만 값 존재, 아이템 상품은 null */
  gcoinAmount: number | null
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
