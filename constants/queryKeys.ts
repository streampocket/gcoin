export const QUERY_KEYS = {
  products: {
    all: () => ['products'] as const,
    list: (params?: Record<string, unknown>) => ['products', params] as const,
    detail: (id: string) => ['products', id] as const,
  },
  myOrders: {
    all: () => ['myOrders'] as const,
  },
} as const
