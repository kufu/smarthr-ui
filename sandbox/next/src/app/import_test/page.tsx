'use client'

// samrthr-ui.css がimportできるかどうかのテスト
import 'smarthr-ui/smarthr-ui.css'

// libs以下のimportができるかどうかのテスト
import { useLatest } from 'smarthr-ui/lib/hooks/useLatest'

export default function About() {
  useLatest({})
  return (
    <main>
      OK
    </main>
  )
}
