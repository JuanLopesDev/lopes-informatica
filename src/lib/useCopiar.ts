import { useState } from 'react'
import { copiar } from './contato'

export function useCopiar() {
  const [ok, setOk] = useState(false)
  return {
    ok,
    copiar: async (texto: string) => {
      if (!(await copiar(texto))) return
      setOk(true)
      setTimeout(() => setOk(false), 2000)
    },
  }
}
