'use client'

import {
  type CSSProperties,
  type ChangeEvent,
  type FC,
  type KeyboardEvent,
  type MouseEvent,
  memo,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { Button, FaMagnifyingGlassIcon, Input, LiveRegion, Scroller } from 'smarthr-ui'

import { useMergeRefs } from '../../../hooks/client/useMergeRefs'
import { useLatest } from '../../../hooks/useLatest'
import { useIntl } from '../../../intl'
import { findDelegateTarget } from '../../../libs/delegate'
import { toSearchText } from '../../../libs/searchText'
import { tv } from '../../../libs/tv'
import { useRichTextEditorContext } from '../context/RichTextEditorContext'
import { VideoIcon } from '../extensions/Video/VideoIcon'
import { useToolbarDropdown } from '../hooks/useToolbarDropdown'
import { isSafeVideoSrc } from '../serializers/safeAttributes'

import { ToolbarButton } from './ToolbarButton'
import { useInsertDialogOpener } from './useInsertDialogOpener'

import type { RovingButtonProps } from '../hooks/useRovingToolbar'
import type { RichTextVideo } from '../types'

const classNameGenerator = tv({
  slots: {
    picker:
      'shr-rte-flex shr-rte-min-h-0 shr-rte-w-[22rem] shr-rte-max-w-full shr-rte-flex-col shr-rte-gap-0.75 shr-rte-p-1',
    body: 'shr-rte-flex shr-rte-min-h-0 shr-rte-flex-col shr-rte-gap-0.5',
    status: 'shr-rte-text-sm shr-rte-text-grey',
    // 余白を文の側に持たせるのは、文が無いときに余白を残さないため
    statusText: 'shr-rte-block shr-rte-py-0.5',
    list: 'shr-rte-m-0 shr-rte-max-h-[18rem] shr-rte-list-none shr-rte-p-0',
    option: [
      'shr-rte-grid shr-rte-w-full shr-rte-cursor-pointer shr-rte-grid-cols-[auto_1fr] shr-rte-items-center shr-rte-gap-x-0.75',
      'shr-rte-rounded-m shr-rte-border-none shr-rte-bg-transparent shr-rte-p-0.5 shr-rte-text-left shr-rte-text-black',
      'focus-visible:shr-rte-focus-indicator hover:shr-rte-bg-white-darken',
    ],
    thumbnail: [
      'shr-rte-row-span-2 shr-rte-flex shr-rte-h-[3.375rem] shr-rte-w-[6rem] shr-rte-items-center shr-rte-justify-center',
      'shr-rte-rounded-s shr-rte-bg-white-darken shr-rte-bg-cover shr-rte-bg-center shr-rte-text-xl shr-rte-text-grey',
    ],
    title: 'shr-rte-self-end shr-rte-break-words shr-rte-text-sm',
    duration: 'shr-rte-self-start shr-rte-text-sm shr-rte-text-grey',
  },
})

const CLASS_NAMES = (() => {
  const { picker, body, status, statusText, list, option, thumbnail, title, duration } =
    classNameGenerator()

  return {
    picker: picker(),
    body: body(),
    status: status(),
    statusText: statusText(),
    list: list(),
    option: option(),
    thumbnail: thumbnail(),
    title: title(),
    duration: duration(),
  }
})()

const TRIGGER_ICON = <VideoIcon />
const SEARCH_ICON = <FaMagnifyingGlassIcon />

const formatDuration = (seconds: number | undefined): string | null => {
  if (seconds === undefined || !Number.isFinite(seconds) || seconds < 0) return null

  const total = Math.floor(seconds)
  const h = Math.floor(total / 3600)
  const m = Math.floor((total % 3600) / 60)
  const s = String(total % 60).padStart(2, '0')

  return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`
}

const isListableVideo = (video: RichTextVideo) =>
  isSafeVideoSrc(video.src) && ((video.poster ?? null) === null || isSafeVideoSrc(video.poster))

type VideoEntry = {
  id: string
  video: RichTextVideo
  searchText: string
  duration: string | null
  posterStyle: CSSProperties | undefined
}

type LoadState =
  { status: 'loading' } | { status: 'error' } | { status: 'loaded'; entries: readonly VideoEntry[] }

const toEntries = (videos: readonly RichTextVideo[], idPrefix: string): VideoEntry[] => {
  const unlisted = videos.filter((video) => !isListableVideo(video))

  if (unlisted.length > 0) {
    console.warn(
      '[RichTextEditor] loadVideos が返した動画のうち、src か poster が http(s) の URL でもルート相対パスでもないものを一覧から除きました',
      unlisted,
    )
  }

  return videos.filter(isListableVideo).map((video, index) => ({
    id: `${idPrefix}-${index}`,
    video,
    searchText: toSearchText(video.title),
    duration: formatDuration(video.duration),
    posterStyle: video.poster
      ? { backgroundImage: `url(${JSON.stringify(video.poster)})` }
      : undefined,
  }))
}

type PickerPanelProps = {
  label: string
  handleDismiss: () => void
  handleInserted: () => void
}

const VideoPickerPanel: FC<PickerPanelProps> = ({ label, handleDismiss, handleInserted }) => {
  const { editor, getVideoHandlers } = useRichTextEditorContext()
  const { localize } = useIntl()
  const idPrefix = useId()
  const [load, setLoad] = useState<LoadState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  const [query, setQuery] = useState('')
  const latest = useLatest({
    load,
    getVideoHandlers,
    editor,
    idPrefix,
    handleDismiss,
    handleInserted,
  })

  useEffect(() => {
    const controller = new AbortController()
    const run = async () => {
      const { loadVideos } = latest.getVideoHandlers()

      if (!loadVideos) return

      try {
        const videos = await loadVideos({ signal: controller.signal })

        if (!controller.signal.aborted) {
          setLoad({ status: 'loaded', entries: toEntries(videos, latest.idPrefix) })
        }
      } catch {
        if (!controller.signal.aborted) setLoad({ status: 'error' })
      }
    }

    // oxlint-disable-next-line typescript/no-floating-promises -- effectの中では完了を待てない。失敗は、runの中でstate(error)に反映している
    run()

    return () => controller.abort()
  }, [attempt, latest])

  const searchInputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const functions = useMemo(
    () => ({
      focusOnMountRef: (node: HTMLInputElement | null) => {
        if (!node) return undefined

        // 開いた直後は位置を測る間 visibility:hidden で、フォーカスを受け付けない
        const frame = requestAnimationFrame(() => node.focus())

        return () => cancelAnimationFrame(frame)
      },
      handleSearchChange: (e: ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
      handleRetry: () => {
        searchInputRef.current?.focus()
        setLoad({ status: 'loading' })
        setAttempt((prev) => prev + 1)
      },
      handleDelegateClick: (e: MouseEvent<HTMLUListElement>) => {
        const option = findDelegateTarget<HTMLButtonElement>(e, 'button[id]')
        const entry =
          option && latest.load.status === 'loaded'
            ? latest.load.entries.find(({ id }) => id === option.id)
            : undefined

        if (!entry) return

        const { src, title, poster } = entry.video

        latest.editor
          .chain()
          .focus()
          .insertContent({ type: 'video', attrs: { src, title, poster: poster ?? null } })
          .run()
        latest.handleInserted()
      },
      handleDelegateKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.nativeEvent.isComposing) return

        if (e.key === 'Escape') {
          e.preventDefault()
          e.stopPropagation()
          latest.handleDismiss()

          return
        }

        if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return

        const targets: Array<HTMLElement | null> = [
          searchInputRef.current,
          ...Array.from(listRef.current?.querySelectorAll('button') ?? []),
        ]
        const index = targets.indexOf(e.target as HTMLElement)
        const next = targets[index + (e.key === 'ArrowDown' ? 1 : -1)]

        if (index === -1 || !next) return

        e.preventDefault()
        next.focus()
      },
    }),
    [latest],
  )

  const searchRef = useMergeRefs(searchInputRef, functions.focusOnMountRef)

  const loadingText = localize({
    id: 'smarthr-ui/RichTextEditor/videoLoading',
    defaultText: '読み込み中...',
  })
  const errorText = localize({
    id: 'smarthr-ui/RichTextEditor/videoLoadError',
    defaultText: '動画の一覧を読み込めませんでした。',
  })
  const emptyText = localize({
    id: 'smarthr-ui/RichTextEditor/videoEmpty',
    defaultText: '動画がありません。',
  })
  const noMatchText = localize({
    id: 'smarthr-ui/RichTextEditor/videoNoMatch',
    defaultText: '該当する動画がありません。',
  })

  const entries = load.status === 'loaded' ? load.entries : null
  const matched = useMemo(() => {
    const searchText = toSearchText(query).trim()

    return entries?.filter((entry) => entry.searchText.includes(searchText)) ?? []
  }, [entries, query])

  const statusText =
    load.status === 'loading'
      ? loadingText
      : load.status === 'error'
        ? errorText
        : load.entries.length === 0
          ? emptyText
          : matched.length === 0
            ? noMatchText
            : ''

  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role -- dialog要素は要素のAPI(show()・showModal())で開閉する前提で、開閉・配置・フォーカスの管理を独自に行うこの実装とは仕組みが異なるため
      role="dialog"
      className={CLASS_NAMES.picker}
      aria-label={label}
      onKeyDown={functions.handleDelegateKeyDown}
    >
      <Input
        ref={searchRef}
        type="search"
        name="videoSearch"
        value={query}
        width="100%"
        aria-label={localize({
          id: 'smarthr-ui/RichTextEditor/videoSearch',
          defaultText: '動画を検索',
        })}
        onChange={functions.handleSearchChange}
        prefix={SEARCH_ICON}
      />
      <div className={CLASS_NAMES.body}>
        <LiveRegion className={CLASS_NAMES.status}>
          {statusText && <span className={CLASS_NAMES.statusText}>{statusText}</span>}
        </LiveRegion>
        {load.status === 'error' && (
          <Button size="S" onClick={functions.handleRetry}>
            {localize({ id: 'smarthr-ui/RichTextEditor/videoReload', defaultText: '再読み込み' })}
          </Button>
        )}
        {matched.length > 0 && (
          <Scroller
            as="ul"
            ref={listRef}
            className={CLASS_NAMES.list}
            onClick={functions.handleDelegateClick}
          >
            {matched.map(({ id, video, duration, posterStyle }) => (
              <li key={id}>
                <button type="button" id={id} className={CLASS_NAMES.option}>
                  <span className={CLASS_NAMES.thumbnail} style={posterStyle}>
                    {!posterStyle && <VideoIcon />}
                  </span>
                  <span className={CLASS_NAMES.title}>{video.title}</span>
                  {duration && <span className={CLASS_NAMES.duration}>{duration}</span>}
                </button>
              </li>
            ))}
          </Scroller>
        )}
      </div>
    </div>
  )
}

type Props = RovingButtonProps & {
  disabled?: boolean
}

export const VideoInsertButton: FC<Props> = memo(
  ({ tabIndex = -1, disabled, onKeyDown, onFocus, ref: refProp }) => {
    const { editor } = useRichTextEditorContext()
    const { localize } = useIntl()
    const { isOpen, setIsOpen, openFrom, restoreFocus, triggerRef, renderDropdown } =
      useToolbarDropdown({ disabled })
    const mergedTriggerRef = useMergeRefs(triggerRef, refProp)

    const label = localize({ id: 'smarthr-ui/RichTextEditor/video', defaultText: '動画を挿入' })

    const latest = useLatest({ onKeyDown, setIsOpen, restoreFocus })

    const functions = useMemo(
      () => ({
        handleTriggerClick: () => latest.setIsOpen((prev) => !prev),
        handleTriggerKeyDown: (e: KeyboardEvent) => {
          switch (e.key) {
            case 'Enter':
            case ' ':
            case 'ArrowDown':
              e.preventDefault()
              e.stopPropagation()
              latest.setIsOpen(true)
              break
            default:
              latest.onKeyDown?.(e)
          }
        },
        handleDismiss: () => {
          latest.setIsOpen(false)
          latest.restoreFocus()
        },
        handleInserted: () => latest.setIsOpen(false),
      }),
      [latest],
    )

    useInsertDialogOpener(editor, 'video', openFrom)

    return (
      <>
        <ToolbarButton
          ref={mergedTriggerRef}
          disabled={disabled}
          tabIndex={tabIndex}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
          onClick={functions.handleTriggerClick}
          onKeyDown={functions.handleTriggerKeyDown}
          onFocus={onFocus}
          icon={TRIGGER_ICON}
          label={label}
        />
        {renderDropdown(
          <VideoPickerPanel
            handleDismiss={functions.handleDismiss}
            handleInserted={functions.handleInserted}
            label={label}
          />,
        )}
      </>
    )
  },
)
