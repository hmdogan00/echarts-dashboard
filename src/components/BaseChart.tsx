import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
}

export function BaseChart({ children }: Props) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 min-h-0">{children}</div>
    </div>
  )
}
