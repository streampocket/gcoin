'use client'

import { useMutation } from '@tanstack/react-query'
import { api } from '@/lib/api'
import { saveAuthSession } from '@/lib/auth'

type SendCodeInput = {
  phone: string
  privacyAgreed: boolean
}

type SendCodeResponse = {
  data: {
    expiresIn: number
    cooldown: number
  }
}

export function useSendGcoinAuthCode() {
  return useMutation({
    mutationFn: (input: SendCodeInput) => api.post<SendCodeResponse>('/gcoin/auth/send', input),
  })
}

type VerifyCodeInput = {
  phone: string
  code: string
}

type VerifyCodeResponse = {
  data: {
    token: string
    expiresIn: number
    phone: string
  }
}

export function useVerifyGcoinAuthCode() {
  return useMutation({
    mutationFn: (input: VerifyCodeInput) => api.post<VerifyCodeResponse>('/gcoin/auth/verify', input),
    onSuccess: (res) => {
      saveAuthSession(res.data)
    },
  })
}
