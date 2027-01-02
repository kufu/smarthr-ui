'use client'

import { EditorContent, useEditorState } from '@tiptap/react'
import { forwardRef, memo, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'

import { useLatest } from '../../../hooks/useLatest'
import { useIntl } from '../../../intl'
import { isActiveElement } from '../../../libs/activeElement'
import { tv } from '../../../libs/tv'
import { RichTextEditorToolbar } from '../Toolbar/RichTextEditorToolbar'
import { isLinkUrl } from '../Toolbar/urlValidation'
import { RichTextEditorProvider } from '../context/RichTextEditorContext'
import { BlockAnnouncer } from '../extensions/Block/BlockAnnouncer'
import { BlockHandle } from '../extensions/Block/BlockHandle'
import { BlockMenu } from '../extensions/Block/BlockMenu'
import { ImageFloatingUI } from '../extensions/Image/ImageFloatingUI'
import { resetImagePlaceholders } from '../extensions/Image/imageUploadPlaceholder'
import { SlashMenu } from '../extensions/Slash/SlashMenu'
import { TableFloatingUI } from '../extensions/Table/TableFloatingUI'
import { VideoFloatingUI } from '../extensions/Video/VideoFloatingUI'
import { YoutubeFloatingUI } from '../extensions/Youtube/YoutubeFloatingUI'
import { useRichTextEditor } from '../hooks/useRichTextEditor'
import { getCharacterCount } from '../serializers/getCharacterCount'
import { getDetachedJSON } from '../serializers/getDetachedJSON'
import { getPlainText } from '../serializers/getPlainText'
import { createEmptyDocument } from '../serializers/sanitizeRichTextJSON'
import { serializeToHTML } from '../serializers/serializeToHTML'
import { editorContentClasses } from '../styles'

import type {
  RichTextChangeMeta,
  RichTextEditorController,
  RichTextEditorProps,
  RichTextFeature,
  RichTextJSON,
} from '../types'
import type { ChainedCommands } from '@tiptap/core'
import type { Editor } from '@tiptap/react'
import type {
  CSSProperties,
  FocusEvent as ReactFocusEvent,
  PointerEvent as ReactPointerEvent,
} from 'react'

const classNameGenerator = tv({
  slots: {
    wrapper: [
      'smarthr-ui-RichTextEditor',
      // box-border は width 指定時に枠線を含めた実寸にするため。
      // Textarea・Input と揃えないと、同じ width を指定しても並べたときに幅がずれる。
      'shr-rte-border-shorthand shr-rte-relative shr-rte-box-border shr-rte-rounded-m',
      'contrast-more:shr-rte-border-high-contrast',
      'focus-within:shr-rte-focus-indicator--outer',
      // ブロックの ⋮⋮ のドラッグ中は、落とし先を BlockHandle が線で示す。標準のカーソルは別の位置を指しうる
      '[&[data-block-dragging]_.prosemirror-dropcursor-block]:shr-rte-hidden [&[data-block-dragging]_.prosemirror-dropcursor-inline]:shr-rte-hidden',
    ],
    // z は表の操作ハンドル（TableContextMenu が 1〜3 を使う）より上に置く。
    // sticky + z で積み重ねコンテキストを作るため、内側のツールチップの z-overlap は
    // このコンテキストの中でしか効かず、同値だと後ろにあるハンドルに負ける。
    toolbarWrapper:
      'shr-rte-sticky shr-rte-top-0 shr-rte-z-[4] shr-rte-rounded-t-[inherit] shr-rte-bg-white',
    content: [
      'smarthr-ui-RichTextEditor-content',
      // editor area
      // 高さは content div の CSS 変数から受ける。未指定なら auto に解決されるため、
      // min-h との併用で「下限は常に 8em」が prop でもドラッグでも同じ経路で担保される。
      // eslint-disable-next-line smarthr-ui/a11y-scroller-has-tabindex -- .ProseMirrorはTiptapが生成するcontenteditable要素で、仕様上デフォルトでフォーカス可能なためtabIndexが無くても既にキーボードで到達・スクロール操作ができる
      '[&_.ProseMirror]:shr-rte-h-[var(--shr-rte-editor-height,auto)] [&_.ProseMirror]:shr-rte-min-h-[8em] [&_.ProseMirror]:shr-rte-overflow-y-auto [&_.ProseMirror]:shr-rte-px-0.75 [&_.ProseMirror]:shr-rte-py-0.5 [&_.ProseMirror]:shr-rte-text-base [&_.ProseMirror]:shr-rte-leading-normal [&_.ProseMirror]:shr-rte-text-black [&_.ProseMirror]:shr-rte-outline-none',
      // placeholder
      '[&_.ProseMirror_p.is-editor-empty:first-child::before]:shr-rte-pointer-events-none [&_.ProseMirror_p.is-editor-empty:first-child::before]:shr-rte-float-left [&_.ProseMirror_p.is-editor-empty:first-child::before]:shr-rte-h-0 [&_.ProseMirror_p.is-editor-empty:first-child::before]:shr-rte-text-grey [&_.ProseMirror_p.is-editor-empty:first-child::before]:shr-rte-content-[attr(data-placeholder)]',
      // content styles (shared with RichTextViewer)
      ...editorContentClasses,
    ],
    characterCountArea:
      'shr-rte-border-t-shorthand shr-rte-px-0.75 shr-rte-py-0.5 shr-rte-text-right shr-rte-text-sm shr-rte-text-grey',
    resizeHandle: [
      'smarthr-ui-RichTextEditor-resizeHandle',
      // wrapper が shr-rte-relative なので、文字数エリアの有無に関係なく右下に出る。
      // 角丸からはみ出さないよう僅かに内側に寄せる。
      // z-1 は TableFloatingUI / ImageFloatingUI / YoutubeFloatingUI が shr-rte-z-0 で絶対配置されるため。
      'shr-rte-absolute shr-rte-bottom-[2px] shr-rte-right-[2px] shr-rte-z-1',
      'shr-rte-flex shr-rte-items-center shr-rte-justify-center',
      'shr-rte-cursor-ns-resize shr-rte-text-sm shr-rte-text-grey',
      'shr-rte-touch-none',
    ],
  },
  variants: {
    disabled: {
      true: {
        wrapper: 'shr-rte-pointer-events-none shr-rte-border-default/50 shr-rte-bg-white-darken',
        toolbarWrapper: 'shr-rte-bg-white-darken',
        content: [
          '[&_.ProseMirror]:shr-rte-text-disabled',
          // 本文中のリンクも、smarthr-ui の TextLink の無効な表示（無効の文字色・下線なし）に揃える
          '[&_.ProseMirror_a]:shr-rte-text-disabled [&_.ProseMirror_a]:shr-rte-no-underline [&_.ProseMirror_th_a]:shr-rte-text-disabled',
        ],
      },
    },
    readOnly: {
      true: {
        wrapper:
          '[&&&]:shr-rte-border-[theme(backgroundColor.background)] [&&&]:shr-rte-bg-background',
      },
    },
    error: {
      true: {
        wrapper: 'shr-rte-border-danger',
      },
    },
    resizable: {
      true: {
        // 文字数テキストとハンドルが重ならないよう右側を広げる。
        // shr-rte-px-0.75 を確実に上書きするため、このファイルの既存作法の詳細度引き上げを使う。
        characterCountArea: '[&&&]:shr-rte-pr-2',
      },
    },
    // ブロックのつまみ（⋮⋮）を本文の左に置き、表の行ハンドルとも重ねないための余白。幅は BlockHandle の枠と揃える。
    // [&_.ProseMirror]:shr-rte-px-0.75 を確実に上書きするため、詳細度を引き上げる
    blockGutter: {
      true: {
        content: '[&&&_.ProseMirror]:shr-rte-pl-2.5',
      },
    },
    hasEditorHeight: {
      true: {
        // 指定した高さに padding を含めるため。
        // 常時付けてはいけない。preflight 無効で既定が content-box のため、
        // 常時 border-box にすると min-h-[8em] に縦 padding が含まれ、
        // 高さ未指定時のデフォルト高さが 144px から 128px に縮む。
        content: '[&_.ProseMirror]:shr-rte-box-border',
      },
    },
  },
})

export const RichTextEditor = memo(
  forwardRef<RichTextEditorController, RichTextEditorProps>(
    (
      {
        value,
        defaultValue,
        outputFormat,
        onChange,
        onFocus,
        onBlur,
        features = ['bold', 'italic', 'bulletList', 'orderedList', 'link'] as const,
        headingLevels,
        hideToolbar,
        disabled,
        readOnly,
        error,
        placeholder,
        showCharacterCount,
        id: editorId,
        'aria-label': ariaLabel,
        'aria-labelledby': ariaLabelledBy,
        'aria-describedby': ariaDescribedBy,
        className,
        editorClassName,
        width,
        height,
        resizable,
        onImageUpload,
        onImageUploadError,
        acceptedMimeTypes,
        loadVideos,
      }: RichTextEditorProps,
      ref,
    ) => {
      const wrapperRef = useRef<HTMLDivElement>(null)
      const toolbarRef = useRef<HTMLDivElement>(null)
      const contentRef = useRef<HTMLDivElement>(null)
      // FormControl は errorMessages を wrapper の aria-invalid で伝えてくる。
      // 見た目もそれに追従させるため state に持つ
      const [formControlInvalid, setFormControlInvalid] = useState(false)
      const [draggedHeight, setDraggedHeight] = useState<number | null>(null)
      // ドラッグ中の起点。state にすると pointermove ごとに購読し直す必要があるため ref に置く
      const dragOriginRef = useRef<{ clientY: number; height: number; minHeight: number } | null>(
        null,
      )
      const isResizable = Boolean(resizable) && !readOnly && !disabled
      // 本文の focus・blur で onFocus・onBlur を呼ばないのは、本文から ⋮⋮ やツールバーへ移るたびに呼ばれ、
      // 利用側の blur での検査などが走るため。エディタの中で最後にフォーカスのあった要素を持ち、外へ出たかはそれで見る
      const focusedRef = useRef<HTMLElement | null>(null)
      // ボタンを押してもフォーカスを移さないブラウザ（Safari・macOS の Firefox）では、ツールバーを押すとフォーカスが body に落ちる。
      // 最後の mousedown がエディタの中（ポータルを含む）なら、body に落ちているだけでは外へ出たと見なさない
      const pointerInsideRef = useRef(false)
      const hasFocusCallbacks = Boolean(onFocus || onBlur)

      const latest = useLatest({ onChange, onFocus, onBlur, outputFormat, draggedHeight, features })

      const functions = useMemo(() => {
        // 移った先を relatedTarget で見ないのは、メニューやダイアログが body 直下のポータルにあり、DOM の包含では
        // エディタの中か外かを見分けられないため。blur の数でも数えないのは、フォーカスのある要素が消えても
        // Firefox と Safari は blur を送らないため。続く focus が届いてから、最後の要素がまだフォーカスを持つかを見る
        let checkTimer: ReturnType<typeof setTimeout> | null = null

        const runCheck = () => {
          const focused = focusedRef.current

          if (checkTimer !== null) clearTimeout(checkTimer)

          checkTimer = null

          const isParked =
            pointerInsideRef.current &&
            (document.activeElement === null || document.activeElement === document.body)

          if (
            focused &&
            wrapperRef.current &&
            (!document.hasFocus() ||
              !((focused.isConnected && isActiveElement(focused)) || isParked))
          ) {
            focusedRef.current = null
            latest.onBlur?.()
          }
        }

        const checkFocus = () => {
          checkTimer ??= setTimeout(runCheck)
        }

        return {
          handleDelegateFocus: (e: ReactFocusEvent) => {
            const isEntering = focusedRef.current === null

            focusedRef.current = e.target as HTMLElement

            if (isEntering) latest.onFocus?.()
          },
          handleDelegateBlur: checkFocus,
          handleDocumentFocusIn: () => {
            if (focusedRef.current) checkFocus()
          },
          // 中かどうかを e.target で見ないのは、メニューがポータルにあって DOM では外に見え、Shadow DOM では対象がホストに
          // 置き換わるため。続いて届く handleDelegateMouseDownCapture が中だと付け直す
          handleDocumentMouseDown: () => {
            pointerInsideRef.current = false

            if (focusedRef.current) checkFocus()
          },
          handleDelegateMouseDownCapture: () => {
            pointerInsideRef.current = true
          },
          // 次のタスクまで待たないのは、タップでは mousedown から click までが同じタスクで送られ、外のボタンの click が
          // onBlur（利用側の blur での検査など）より先に走るため
          handleDocumentClick: () => {
            if (checkTimer !== null) runCheck()
          },
          handleChange: (nextJson: RichTextJSON, meta: RichTextChangeMeta) => {
            if (!latest.onChange) return
            if (latest.outputFormat === 'html') {
              ;(latest.onChange as (value: string, meta: RichTextChangeMeta) => void)(
                meta.html,
                meta,
              )
              return
            }
            ;(latest.onChange as (value: RichTextJSON, meta: RichTextChangeMeta) => void)(
              nextJson,
              meta,
            )
          },
          handleResizePointerDown: (e: ReactPointerEvent) => {
            // 右クリックはコンテキストメニューが開き、pointerup が届かないままドラッグが残る
            if (e.button !== 0) return

            const proseMirror = contentRef.current?.querySelector<HTMLElement>('.ProseMirror')

            if (!proseMirror) return

            // ドラッグ中に本文のテキストが選択されるのを防ぐ
            e.preventDefault()

            dragOriginRef.current = {
              clientY: e.clientY,
              height: latest.draggedHeight ?? proseMirror.getBoundingClientRect().height,
              // 下限は CSS の min-height を正とする。px を直書きするとトークンと二重管理になるため
              minHeight: parseFloat(getComputedStyle(proseMirror).minHeight) || 0,
            }
          },
        }
      }, [latest])

      // blur だけで確かめないのは、フォーカスのある要素が消えても Firefox と Safari は blur を送らないため
      useEffect(() => {
        if (!hasFocusCallbacks) return undefined

        document.addEventListener('focusin', functions.handleDocumentFocusIn, true)
        document.addEventListener('mousedown', functions.handleDocumentMouseDown, true)
        document.addEventListener('click', functions.handleDocumentClick, true)

        return () => {
          document.removeEventListener('focusin', functions.handleDocumentFocusIn, true)
          document.removeEventListener('mousedown', functions.handleDocumentMouseDown, true)
          document.removeEventListener('click', functions.handleDocumentClick, true)
        }
      }, [hasFocusCallbacks, functions])

      // setPointerCapture ではなく window で受ける。ハンドルの外にポインタが出ても
      // 追従させる必要があり、かつ jsdom が setPointerCapture を実装していないため。
      useEffect(() => {
        if (!isResizable) return

        const handleMove = (e: PointerEvent) => {
          const origin = dragOriginRef.current

          if (origin) {
            // CSS の min-height でも見た目は止まるが、保持値が下限を下回ると
            // 次のドラッグの起点がずれて「動かしても変わらない」状態になるためここでも止める
            setDraggedHeight(
              Math.max(origin.minHeight, origin.height + (e.clientY - origin.clientY)),
            )
          }
        }

        const handleUp = () => {
          dragOriginRef.current = null
        }

        window.addEventListener('pointermove', handleMove)
        window.addEventListener('pointerup', handleUp)
        window.addEventListener('pointercancel', handleUp)

        return () => {
          window.removeEventListener('pointermove', handleMove)
          window.removeEventListener('pointerup', handleUp)
          window.removeEventListener('pointercancel', handleUp)
          // ドラッグ中に readOnly/disabled へ切り替わったら、そのドラッグは打ち切る
          dragOriginRef.current = null
        }
      }, [isResizable])

      const { editor } = useRichTextEditor({
        value,
        defaultValue,
        onChange: onChange ? functions.handleChange : undefined,
        onImageUpload,
        onImageUploadError,
        acceptedMimeTypes,
        features,
        headingLevels,
        disabled,
        readOnly,
        placeholder,
        toolbarRef,
      })

      const controller = useMemo<RichTextEditorController>(() => {
        // 可否の判定を Tiptap のコマンドに任せない。editable=false でも、features で操作を外した書式でも実行されるため。
        // clear は止めない。フォームのリセットのようにプログラムから呼ぶもので、
        // ネイティブの input も disabled で値の代入は止めないため
        //
        // chain().focus() から始めない。focus は後続のコマンドが失敗しても requestAnimationFrame で実行され、
        // 書式が変わらないままフォーカスだけが本文へ移る
        const runIfAllowed = (
          feature: RichTextFeature,
          apply: (chain: ChainedCommands) => ChainedCommands,
        ) => {
          if (
            editor?.isEditable &&
            latest.features.includes(feature) &&
            apply(editor.chain()).run()
          ) {
            editor.commands.focus()
          }
        }

        return {
          focus: () => editor?.chain().focus().run(),
          clear: () =>
            editor
              ?.chain()
              .focus()
              .clearContent()
              .command(({ tr }) => {
                resetImagePlaceholders(tr)

                return true
              })
              .run(),
          getJSON: () => (editor ? getDetachedJSON(editor) : createEmptyDocument()),
          // editor.getHTML() は拡張の renderHTML をそのまま使うためサニタイズされない。
          // onChange の meta.html と同じ結果を返すよう共通シリアライザーを通す。
          getHTML: () => (editor ? serializeToHTML(editor.getJSON()) : ''),
          getText: () => (editor ? getPlainText(editor.state.doc, editor.schema) : ''),
          isEmpty: () => editor?.isEmpty ?? true,
          toggleBold: () => runIfAllowed('bold', (chain) => chain.toggleBold()),
          toggleItalic: () => runIfAllowed('italic', (chain) => chain.toggleItalic()),
          toggleBulletList: () => runIfAllowed('bulletList', (chain) => chain.toggleBulletList()),
          toggleOrderedList: () =>
            runIfAllowed('orderedList', (chain) => chain.toggleOrderedList()),
          toggleBlockquote: () => runIfAllowed('blockquote', (chain) => chain.toggleBlockquote()),
          setHeading: (level: 1 | 2 | 3 | 4) =>
            runIfAllowed('heading', (chain) => chain.setHeading({ level })),
          setLink: (href: string) => {
            const trimmed = href.trim()

            // Tiptap の setLink は相対パスなども通すが、サニタイズと HTML 出力で落ちて保存後にリンクが消える
            if (isLinkUrl(trimmed)) {
              runIfAllowed('link', (chain) =>
                chain.extendMarkRange('link').setLink({ href: trimmed }),
              )
            }
          },
          unsetLink: () =>
            runIfAllowed('link', (chain) => chain.extendMarkRange('link').unsetLink()),
        }
      }, [editor, latest])

      useImperativeHandle(ref, () => controller, [controller])

      // wrapper の id を本文へ移す仕組みだけに任せない。移した後は wrapper に id が無く、
      // 指定をやめても React が消す対象が無いため、本文に古い id が残る
      useEffect(() => {
        if (!editor || editor.isDestroyed || !editorId) return

        const proseMirrorEl = editor.view.dom
        proseMirrorEl.setAttribute('id', editorId)

        return () => {
          if (proseMirrorEl.id === editorId) proseMirrorEl.removeAttribute('id')
        }
      }, [editor, editorId])

      // FormControlとの連携:
      // content wrapper divにdata-smarthr-ui-inputを静的に付与し、
      // FormControlがuseEffectでid/aria-describedbyを付与する。
      // MutationObserverでwrapperの属性変更を監視し、ProseMirror divに転写する。
      useEffect(() => {
        if (!editor || editor.isDestroyed || !contentRef.current) return

        const wrapperEl = contentRef.current
        const proseMirrorEl = editor.view.dom

        proseMirrorEl.setAttribute('role', 'textbox')
        proseMirrorEl.setAttribute('aria-multiline', 'true')

        if (ariaLabel) {
          proseMirrorEl.setAttribute('aria-label', ariaLabel)
        } else {
          proseMirrorEl.removeAttribute('aria-label')
        }

        // document から探さないのは、Shadow DOM の中のラベルが見つからないため
        const root = proseMirrorEl.getRootNode() as Document | ShadowRoot

        const syncLabelledBy = () => {
          if (ariaLabelledBy) {
            proseMirrorEl.setAttribute('aria-labelledby', ariaLabelledBy)
            return
          }

          // label を aria-labelledby にすると aria-label より優先されてしまう。
          // ネイティブの入力要素では aria-label が label より優先される
          if (ariaLabel) {
            proseMirrorEl.removeAttribute('aria-labelledby')
            return
          }

          const id = proseMirrorEl.getAttribute('id')
          // id をセレクターに埋め込まない。引用符などを含むと querySelector が例外を投げる
          const label = id
            ? Array.from(root.querySelectorAll('label')).find((el) => el.htmlFor === id)
            : undefined

          if (label?.id) {
            proseMirrorEl.setAttribute('aria-labelledby', label.id)
          } else {
            proseMirrorEl.removeAttribute('aria-labelledby')
          }
        }

        // wrapper の監視だけでは足りない。label の id や for だけが書き換わることがある。
        // 見つかった label だけを監視しないのは、for を付け替えて戻したときに取りこぼすため。
        // childList は入力のたびに反応するので見ない。後から差し込まれた label は拾えない
        const labelObserver = new MutationObserver((records) => {
          const isRelevant = records.some(
            ({ target }) => target === proseMirrorEl || (target as Element).tagName === 'LABEL',
          )
          if (isRelevant) syncLabelledBy()
        })

        const syncAttributes = () => {
          const id = wrapperEl.getAttribute('id')
          // 指定値を wrapper に描かない。FormControl が足した id ごと React に上書きされるため
          const describedByTokens = [ariaDescribedBy, wrapperEl.getAttribute('aria-describedby')]
            .flatMap((attribute) => attribute?.split(/\s+/) ?? [])
            .filter(Boolean)
          const describedBy = [...new Set(describedByTokens)].join(' ')
          // FormControl が出すのは 'true' のみ。'false' を真と読むと常にエラー表示になる
          const externalInvalid = wrapperEl.getAttribute('aria-invalid')
          const invalidFromFormControl = externalInvalid === 'true'

          setFormControlInvalid(invalidFromFormControl)

          if (id) {
            proseMirrorEl.setAttribute('id', id)
            // wrapper に残すと同じ id が2つになる。付け直されても、この監視でまた本文へ移す
            wrapperEl.removeAttribute('id')
          }

          syncLabelledBy()

          if (describedBy) {
            proseMirrorEl.setAttribute('aria-describedby', describedBy)
          } else {
            proseMirrorEl.removeAttribute('aria-describedby')
          }

          // grammar / spelling は「文法・綴りの誤り」を表す別の値なので、
          // error が立っていないときは潰さずそのまま通す
          const keptInvalid =
            externalInvalid === 'grammar' || externalInvalid === 'spelling' ? externalInvalid : null
          const ariaInvalid = error || invalidFromFormControl ? 'true' : keptInvalid

          if (ariaInvalid) {
            proseMirrorEl.setAttribute('aria-invalid', ariaInvalid)
          } else {
            proseMirrorEl.removeAttribute('aria-invalid')
          }
        }

        // label の for が指すのは div なので、ブラウザはクリックでフォーカスを移してくれない。
        // 委譲で拾い、for が本文の id と一致するものだけ処理する
        const handleLabelClick = (e: Event) => {
          const target = e.target as HTMLElement | null
          const label = target?.closest('label')
          const id = proseMirrorEl.getAttribute('id')

          const isOwnLabel = Boolean(label) && Boolean(id) && label?.htmlFor === id
          // ラベルの中のリンクやボタンは、それ自体の操作が優先される
          const hitsInteractive = Boolean(target?.closest('a, button, input, select, textarea'))

          if (!isOwnLabel || hitsInteractive) return

          if (editor.isEditable) {
            e.preventDefault()
            editor.commands.focus()
          } else if (proseMirrorEl.tabIndex >= 0) {
            // readOnly。focus コマンドは選択範囲を作り直すので、要素へのフォーカスだけにする
            e.preventDefault()
            proseMirrorEl.focus()
          }
        }

        syncAttributes()

        const observer = new MutationObserver(syncAttributes)
        observer.observe(wrapperEl, {
          attributes: true,
          attributeFilter: ['id', 'aria-describedby', 'aria-invalid'],
        })
        if (!ariaLabelledBy && !ariaLabel) {
          labelObserver.observe(root, {
            attributes: true,
            attributeFilter: ['id', 'for'],
            subtree: true,
          })
        }
        // document で受けない。Shadow DOM の中のクリックは e.target がホスト要素に置き換わる
        root.addEventListener('click', handleLabelClick)

        return () => {
          observer.disconnect()
          labelObserver.disconnect()
          root.removeEventListener('click', handleLabelClick)
        }
      }, [editor, error, ariaLabel, ariaLabelledBy, ariaDescribedBy])

      // disabled/readOnlyはどちらも本文がcontenteditable="false"になるだけで区別が付かない。
      // role="textbox"を明示している以上、対応する状態も明示しないと支援技術に伝わらない。
      // 値false（aria-disabled="false"）ではなく属性ごと外すのは、ariaの既定値がfalseであり
      // 「未指定」と同義のため。
      useEffect(() => {
        if (!editor || editor.isDestroyed) return
        const proseMirrorEl = editor.view.dom

        const toggleAriaState = (name: string, isOn: boolean | undefined) => {
          if (isOn) {
            proseMirrorEl.setAttribute(name, 'true')
          } else {
            proseMirrorEl.removeAttribute(name)
          }
        }

        toggleAriaState('aria-disabled', disabled)
        toggleAriaState('aria-readonly', readOnly)

        // contenteditable="false" の要素はフォーカスできず、readOnly だと Tab で本文に届かない。
        // ネイティブの readonly と同じく、disabled でなければ順番に含める
        if (readOnly && !disabled) {
          proseMirrorEl.setAttribute('tabindex', '0')
        } else {
          proseMirrorEl.removeAttribute('tabindex')
        }

        // tabindex を外してもフォーカスは残る。ネイティブの input と同じく disabled になったら外す
        const root = proseMirrorEl.getRootNode() as Document | ShadowRoot
        if (disabled && proseMirrorEl === root.activeElement) {
          proseMirrorEl.blur()
        }

        if (!disabled) return

        // disabled の本文中のリンクは、無効な見た目になる。href を持つ a 要素のままだと、
        // キーボードではフォーカス・遷移ができてしまうため、操作もできないようにする。
        // a 要素は ProseMirror が描画するが、mark の要素の属性の変化は ProseMirror に無視されるため、
        // 属性を足しても描き直されない。本文が差し替わって a 要素が作り直された場合は、監視して付け直す
        const disableLinks = () => {
          proseMirrorEl.querySelectorAll('a[href]:not([aria-disabled="true"])').forEach((link) => {
            link.setAttribute('aria-disabled', 'true')
            link.setAttribute('tabindex', '-1')
          })
        }
        // tabindex="-1" でも、支援技術の操作やスクリプトからは実行できるため、遷移そのものを止める
        const preventLinkNavigation = (e: Event) => {
          if ((e.target as Element | null)?.closest?.('a[aria-disabled="true"]')) {
            e.preventDefault()
          }
        }

        disableLinks()

        const linkObserver = new MutationObserver(disableLinks)
        linkObserver.observe(proseMirrorEl, { childList: true, subtree: true })
        proseMirrorEl.addEventListener('click', preventLinkNavigation)

        const activeLink = root.activeElement?.closest?.('a')
        if (activeLink && proseMirrorEl.contains(activeLink)) {
          activeLink.blur()
        }

        return () => {
          linkObserver.disconnect()
          proseMirrorEl.removeEventListener('click', preventLinkNavigation)
          proseMirrorEl.querySelectorAll('a[aria-disabled="true"]').forEach((link) => {
            link.removeAttribute('aria-disabled')
            link.removeAttribute('tabindex')
          })
        }
      }, [editor, disabled, readOnly])

      const wrapperStyle = useMemo(
        () => ({ width: typeof width === 'number' ? `${width}px` : width }),
        [width],
      )

      const contentStyle = useMemo(() => {
        const editorHeight =
          draggedHeight !== null
            ? `${draggedHeight}px`
            : typeof height === 'number'
              ? `${height}px`
              : height

        if (editorHeight === undefined) return undefined

        return { '--shr-rte-editor-height': editorHeight } as CSSProperties
      }, [draggedHeight, height])

      const invalid = error || formControlInvalid
      const hasEditorHeight = contentStyle !== undefined
      const showEditingChrome = editor !== null && !readOnly && !disabled && !hideToolbar
      const showBlockHandle = showEditingChrome && features.includes('blockActions')
      // readOnly・disabled には連動させない。切り替えのたびに本文が横にずれ、折り返しも変わる
      const blockGutter = !hideToolbar && features.includes('blockActions')
      const classNames = useMemo(() => {
        const { wrapper, toolbarWrapper, content, characterCountArea, resizeHandle } =
          classNameGenerator()

        return {
          wrapper: wrapper({ disabled, readOnly, error: invalid, className }),
          toolbarWrapper: toolbarWrapper({ disabled }),
          content: content({
            disabled,
            hasEditorHeight,
            blockGutter,
            className: editorClassName,
          }),
          characterCountArea: characterCountArea({ resizable: isResizable }),
          resizeHandle: resizeHandle(),
        }
      }, [
        disabled,
        readOnly,
        invalid,
        isResizable,
        hasEditorHeight,
        blockGutter,
        className,
        editorClassName,
      ])

      // editorが未初期化でもwrapperは常に描画する
      // FormControlがdata-smarthr-ui-inputを初回mountで発見できるようにするため
      const toolbar = editor && !readOnly && !hideToolbar && (
        <RichTextEditorProvider
          disabled={disabled}
          editor={editor}
          features={features}
          headingLevels={headingLevels}
          acceptedMimeTypes={acceptedMimeTypes}
          loadVideos={loadVideos}
          onImageUpload={onImageUpload}
          onImageUploadError={onImageUploadError}
        >
          <div ref={toolbarRef} className={classNames.toolbarWrapper}>
            <RichTextEditorToolbar />
          </div>
        </RichTextEditorProvider>
      )

      return (
        // oxlint-disable-next-line jsx-a11y/no-static-element-interactions
        <div
          ref={wrapperRef}
          className={classNames.wrapper}
          style={wrapperStyle}
          onFocus={functions.handleDelegateFocus}
          onBlur={functions.handleDelegateBlur}
          onMouseDownCapture={functions.handleDelegateMouseDownCapture}
        >
          {toolbar}
          <div
            ref={contentRef}
            // id は本文に直接付けず、ここから本文へ写す。FormControl はここにある利用者の id を尊重するため
            id={editorId}
            className={classNames.content}
            style={contentStyle}
            data-smarthr-ui-input="true"
          >
            {editor && <EditorContent editor={editor} />}
          </div>
          {showEditingChrome && features.includes('table') && (
            <TableFloatingUI containerRef={wrapperRef} features={features} editor={editor} />
          )}
          {showEditingChrome && features.includes('image') && (
            <ImageFloatingUI containerRef={wrapperRef} editor={editor} />
          )}
          {showEditingChrome && features.includes('youtube') && (
            <YoutubeFloatingUI containerRef={wrapperRef} editor={editor} />
          )}
          {showEditingChrome && features.includes('video') && (
            <VideoFloatingUI containerRef={wrapperRef} editor={editor} />
          )}
          {showEditingChrome && features.includes('slashCommand') && (
            <SlashMenu editor={editor} features={features} headingLevels={headingLevels} />
          )}
          {showBlockHandle && (
            <>
              <BlockHandle containerRef={wrapperRef} editor={editor} />
              <BlockMenu editor={editor} />
            </>
          )}
          {/* hideToolbar では隠さない。移動のキーはツールバーが無くても効く */}
          {editor && !readOnly && !disabled && features.includes('blockActions') && (
            <BlockAnnouncer editor={editor} />
          )}
          {editor && showCharacterCount && !readOnly && (
            <CharacterCount editor={editor} className={classNames.characterCountArea} />
          )}
          {isResizable && (
            <div
              className={classNames.resizeHandle}
              aria-hidden="true"
              onPointerDown={functions.handleResizePointerDown}
            >
              <ResizeHandleGrip />
            </div>
          )}
        </div>
      )
    },
  ),
)

/**
 * ネイティブの textarea のリサイズハンドルと同じ斜線グリップ。
 *
 * Icon コンポーネントを使わないのは、Font Awesome に斜線グリップのアイコンが無いため。
 * 近い FaUpRightAndDownLeftFromCenterIcon は斜めの双方向矢印で見た目が別物になる。
 * ブラウザ標準の resize に任せる方法も採らなかった。resize は overflow が visible 以外の
 * 要素にしか効かず、wrapper に overflow を付けるとツールバーの sticky がページ追従しなくなり、
 * wrapper 内に絶対配置しているテーブルの「+列」バーも clip されるため。
 */
const ResizeHandleGrip = () => (
  <svg viewBox="0 0 10 10" focusable="false" width="1em" height="1em" aria-hidden="true">
    {/*
      strokeWidth は 1em(13.7px) / viewBox 10 の比率で約1pxになる値。ネイティブの線幅に合わせる。
      斜線は viewBox いっぱいには引かない。掴む領域(1em)は保ったまま、
      描画サイズだけネイティブ(約7px四方)に寄せるため。
    */}
    <path d="M9 3 3 9M9 6 6 9" stroke="currentColor" fill="none" strokeWidth="0.75" />
  </svg>
)

const CharacterCount = memo(({ editor, className }: { editor: Editor; className: string }) => {
  const { localize } = useIntl()

  const count = useEditorState({
    editor,
    selector: ({ editor: e }) => getCharacterCount(e.state.doc, e.schema),
  })

  return (
    <div className={className}>
      {localize(
        { id: 'smarthr-ui/RichTextEditor/characterCount', defaultText: '文字数：{count}' },
        { count },
      )}
    </div>
  )
})
