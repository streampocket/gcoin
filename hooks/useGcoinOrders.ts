'use client'

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { QUERY_KEYS } from '@/constants/queryKeys'
import type { GcoinOrder } from '@/types/order'

type CreateOrderResponse = {
  data: GcoinOrder
}

export function useCreateGcoinOrder() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (input: { productId: string }) =>
      api.post<CreateOrderResponse>('/gcoin/orders', input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.myOrders.all() })
    },
  })
}

type MyOrdersResponse = {
  data: GcoinOrder[]
}

export function useMyGcoinOrders(enabled: boolean) {
  return useQuery({
    queryKey: QUERY_KEYS.myOrders.all(),
    queryFn: () => api.get<MyOrdersResponse>('/gcoin/orders/me'),
    enabled,
  })
}
