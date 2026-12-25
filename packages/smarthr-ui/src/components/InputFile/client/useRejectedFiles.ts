import { useCallback, useId, useState } from 'react'

const INITIAL_STATE = {
  /** 除外したファイルの件数。0の場合は通知を表示しない */
  count: 0,
  /** 除外が発生した回数。同じ件数が続けて除外された場合も、通知を作り直して再度読み上げるために使う */
  noticeKey: 0,
}

/**
 * acceptに一致せず除外したファイルの件数を管理するフック。
 * InputFileNative・InputFileMultiplyAppendableで、RejectedFilesNoticeの表示に使う
 */
export const useRejectedFiles = (describedby: string | undefined) => {
  const [{ count, noticeKey }, setState] = useState(INITIAL_STATE)
  const id = useId()

  // HINT: 0を渡すと、表示中の通知を消す
  const setRejectedCount = useCallback((newCount: number) => {
    setState((current) => {
      if (newCount > 0) {
        return { count: newCount, noticeKey: current.noticeKey + 1 }
      }

      return current.count > 0 ? { ...current, count: 0 } : current
    })
  }, [])

  return {
    rejectedCount: count,
    rejectedNoticeKey: noticeKey,
    rejectedMessageId: id,
    // HINT: 利用者が指定したaria-describedbyを残したまま、通知を入力要素に関連付ける
    describedby: count > 0 ? [describedby, id].filter(Boolean).join(' ') : describedby,
    setRejectedCount,
  }
}
