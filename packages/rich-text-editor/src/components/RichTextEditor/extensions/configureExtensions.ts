import { Extension } from '@tiptap/core'
import { Color } from '@tiptap/extension-color'
import { FileHandler } from '@tiptap/extension-file-handler'
import { Placeholder } from '@tiptap/extension-placeholder'
import { TableRow } from '@tiptap/extension-table'
import { TextAlign } from '@tiptap/extension-text-align'
import { BackgroundColor, FontSize, TextStyle } from '@tiptap/extension-text-style'
import { StarterKit } from '@tiptap/starter-kit'

import { BlockActions } from './Block/BlockActions'
import { BlockBackground } from './BlockBackground/BlockBackground'
import { patchBlockBackgroundCarry } from './BlockBackground/carryBlockBackground'
import { CustomYoutube } from './CustomYoutube'
import { CustomImage } from './Image/CustomImage'
import { createImagePasteExtension } from './Image/imagePaste'
import { imageUploadPlaceholderPlugin } from './Image/imageUploadPlaceholder'
import { DEFAULT_MIME_TYPES, matchesMimeType } from './Image/mimeTypes'
import { uploadAndInsertImage } from './Image/uploadAndInsertImage'
import { LineHeight } from './LineHeight'
import { LinkShortcut } from './LinkShortcut'
import { MediaToolbarShortcut } from './MediaToolbarShortcut'
import { SlashCommand } from './Slash/SlashCommand'
import { CellAppearance } from './Table/CellAppearance'
import { CustomTable } from './Table/CustomTable'
import { SafeTableCell, SafeTableHeader } from './Table/SafeTableCell'
import { CustomVideo } from './Video/CustomVideo'
import {
  type HeadingLevel,
  SUPPORTED_HEADING_LEVELS,
  createHeadingOperationLimiter,
} from './configureHeading'
import { InsertDialogs } from './insertDialogs'
import { patchListItemShiftTab } from './listItemShiftTab'
import { PasteIntoEmptyTextblock } from './pasteIntoEmptyTextblock'
import { patchPlaceholderBreak } from './placeholderBreak'
import { PlayerIsolation } from './playerIsolation'
import { createOperationRestrictor } from './restrictOperations'
import { NO_RUNTIME_OPTIONS } from './runtimeOptions'
import {
  BLOCK_STYLE_TYPES,
  IMAGE_OPTIONS,
  STARTER_KIT_OPTIONS,
  TABLE_OPTIONS,
  YOUTUBE_OPTIONS,
  patchLinkTitle,
} from './schemaExtensions'
import { patchTrailingNode } from './trailingNode'

import type { GetRichTextRuntimeOptions } from './runtimeOptions'
import type { RichTextFeature } from '../types'
import type { AnyExtension } from '@tiptap/react'

type ConfigureExtensionsOptions = {
  /** 変化しない前提の設定。動的に変える場合は getRuntimeOptions を使う */
  features?: readonly RichTextFeature[]
  /** 新しく適用できる見出しレベル。schema に載せるレベルとは別 */
  allowedHeadingLevels?: readonly HeadingLevel[]
  /**
   * マウント後に変わりうる設定の getter。
   * Editor を作り直さずに最新値を反映するため、値ではなく getter で受ける。
   */
  getRuntimeOptions?: GetRichTextRuntimeOptions
}

export const configureExtensions = ({
  features,
  allowedHeadingLevels,
  getRuntimeOptions,
}: ConfigureExtensionsOptions = {}): AnyExtension[] => {
  const getOptions: GetRichTextRuntimeOptions =
    getRuntimeOptions ??
    (features === undefined && allowedHeadingLevels === undefined
      ? NO_RUNTIME_OPTIONS
      : () => ({ features, allowedHeadingLevels }))
  const getFeatures = () => getOptions().features ?? []
  const getAllowedHeadingLevels = () =>
    getOptions().allowedHeadingLevels ?? SUPPORTED_HEADING_LEVELS

  // schemaは常に全書式を載せる。featuresに無い書式が入力に含まれていても失わないため。
  // Tiptapは未知のmark/nodeを含むJSONを受け取るとドキュメント全体を空にするので、
  // featuresでschemaを削ると既存データが消える。
  // featuresは「新しく適用できる操作」の制限として、操作だけを剥がして表現する。
  const restrict = createOperationRestrictor(getFeatures)
  const limitHeading = createHeadingOperationLimiter(getAllowedHeadingLevels)

  const extensions: AnyExtension[] = [
    StarterKit.configure(STARTER_KIT_OPTIONS).extend({
      addExtensions() {
        // patch を restrict より先に通す。features にリストが無いとき restrict が
        // addKeyboardShortcuts を空にするので、差し替えた Shift-Tab もそこで消える。
        return (this.parent?.() ?? []).map((extension) => {
          let converted = patchLinkTitle(extension)
          converted = patchPlaceholderBreak(converted)
          converted = patchListItemShiftTab(converted)
          converted = patchTrailingNode(converted)
          converted = limitHeading(converted)
          // limitHeading より前に通さないのは、limitHeading が入力ルールを this.parent() を呼ばずに作り直し、包んだものが消えるため
          converted = patchBlockBackgroundCarry(converted)
          return restrict(converted)
        })
      },
    }),
    restrict(
      TextAlign.extend({
        addKeyboardShortcuts() {
          return {
            ...this.parent?.(),
            // ツールバーの左揃えと同じく指定を外す。標準は left を明示するため、
            // 同じ見た目のまま保存データが2通りになる
            'Mod-Shift-l': () => this.editor.commands.unsetTextAlign(),
          }
        },
      }).configure({ types: BLOCK_STYLE_TYPES }),
    ),
    restrict(
      CustomImage.configure({
        ...IMAGE_OPTIONS,
        // ドラッグリサイズは NodeView 側の機能なので、操作を剥がすだけでは止まらない
        isResizable: () => getFeatures().includes('image'),
        resize: {
          enabled: true,
          alwaysPreserveAspectRatio: true,
          minWidth: 100,
          minHeight: 100,
        },
      }),
    ),
    // features に無い間も登録しておく。後から足せないため、操作の可否は実行時に判定する。
    restrict(LinkShortcut),
    restrict(SlashCommand),
    restrict(BlockActions.configure({ getFeatures, getAllowedHeadingLevels })),
    InsertDialogs,
    MediaToolbarShortcut,
    PlayerIsolation,
    // アップロード中プレースホルダ（ドキュメント非汚染の Decoration）
    Extension.create({
      name: 'imageUploadPlaceholder',
      addProseMirrorPlugins() {
        return [imageUploadPlaceholderPlugin()]
      },
    }),
    // allowedMimeTypes は渡さない。FileHandler の判定が完全一致で `image/*` を通せず、
    // ファイル選択ダイアログの accept 属性と挙動がずれるため、フィルタは自前で行う。
    // onPaste は使わない（HTMLを含むクリップボードで二重挿入になる）。
    FileHandler.configure({
      onDrop: (editor, files, pos) => {
        // 1回のドロップで使う関数はここで確定させる
        const { onImageUpload, onImageUploadError, acceptedMimeTypes } = getOptions()

        if (!onImageUpload || !getFeatures().includes('image')) return

        const mimeTypes = acceptedMimeTypes ?? DEFAULT_MIME_TYPES
        const file = files.find((f) => matchesMimeType(f.type, mimeTypes))

        if (file) {
          // oxlint-disable-next-line typescript/no-floating-promises -- 完了を待たずに処理を続ける。失敗は、uploadAndInsertImageの中でonImageUploadErrorに通知している
          uploadAndInsertImage(editor, file, pos, onImageUpload, onImageUploadError)
        }
      },
    }),
    createImagePasteExtension({ getRuntimeOptions: getOptions }),
    PasteIntoEmptyTextblock,
  ]

  extensions.push(
    restrict(
      CustomYoutube.configure({
        ...YOUTUBE_OPTIONS,
        // ドラッグリサイズは NodeView 側の機能なので、操作を剥がすだけでは止まらない
        isResizable: () => getFeatures().includes('youtube'),
      }),
    ),
    restrict(
      CustomVideo.configure({
        // ドラッグリサイズは NodeView 側の機能なので、操作を剥がすだけでは止まらない
        isResizable: () => getFeatures().includes('video'),
      }),
    ),
    restrict(
      CustomTable.configure({
        ...TABLE_OPTIONS,
        resizable: true,
        isColumnResizable: () => getFeatures().includes('table'),
      }),
      { keepPlugins: true },
    ),
    TableRow,
    CellAppearance,
    SafeTableHeader,
    SafeTableCell,
    // textStyleはcolor/backgroundColor/fontSizeの入れ物。これがschemaに無いと
    // textStyle markを含むJSONでドキュメント全体が消えるため常に載せる。
    TextStyle.configure(),
    restrict(Color.configure()),
    restrict(BackgroundColor.configure()),
    restrict(FontSize.configure()),
    restrict(LineHeight.configure({ types: BLOCK_STYLE_TYPES })),
    BlockBackground.configure({ getFeatures }),
  )

  extensions.push(
    // 文字列が空でも登録しておく。未指定から指定へ変わったときに extension を足し直せない。
    Placeholder.configure({
      placeholder: () => getOptions().placeholder ?? '',
    }),
  )

  return extensions
}

const FEATURE_SET = {
  bold: true,
  italic: true,
  strike: true,
  underline: true,
  code: true,
  codeBlock: true,
  bulletList: true,
  orderedList: true,
  blockquote: true,
  horizontalRule: true,
  link: true,
  heading: true,
  color: true,
  backgroundColor: true,
  blockBackgroundColor: true,
  fontSize: true,
  lineHeight: true,
  textAlign: true,
  image: true,
  youtube: true,
  video: true,
  table: true,
  slashCommand: true,
  blockActions: true,
} as const satisfies Record<RichTextFeature, true>

/** すべての feature */
export const ALL_FEATURES = Object.keys(FEATURE_SET) as readonly RichTextFeature[]
