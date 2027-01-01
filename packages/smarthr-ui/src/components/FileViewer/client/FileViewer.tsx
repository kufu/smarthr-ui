'use client'

import {
  type ComponentPropsWithRef,
  type FC,
  type MouseEvent,
  type PropsWithChildren,
  type ReactNode,
  memo,
  useMemo,
  useState,
} from 'react'

import { useLayoutEffectRef } from '../../../hooks/client/useLayoutEffectRef'
import { useLatest } from '../../../hooks/useLatest'
import { Localizer } from '../../../intl'
import { Button } from '../../Button'
import { DropdownMenuButton } from '../../Dropdown'
import {
  FaArrowRotateLeftIcon,
  FaMagnifyingGlassMinusIcon,
  FaMagnifyingGlassPlusIcon,
} from '../../Icon'
import { Cluster } from '../../Layout'
import { Loader } from '../../Loader'
import { Scroller } from '../../Scroller'
import { VisuallyHiddenText } from '../../VisuallyHiddenText'

import { ImageViewer } from './ImageViewer'
import { PDFViewer } from './PDFViewer'
import { SearchController } from './SearchController'
import { VideoViewer } from './VideoViewer'
import { usePDFSearch } from './usePDFSearch'

import type { FileForViewer } from './types'

const defaultScaleStep = 0.2
const defaultScaleSteps = [0.2, 0.6, 1, 1.6, 2, 3]

type OnPasswordType = ComponentPropsWithRef<typeof PDFViewer>['handlePassword']

type Props = {
  file: FileForViewer
  width?: number

  /*
   * 拡大縮小率のステップを、100%を1とした配列で指定します。
   * */
  scaleSteps?: number[]

  scaleStep?: number
  onPassword?: OnPasswordType
  onLoadError?: (error: unknown) => void
  /** PDF表示時に検索ボックスを表示するかどうか */
  searchable?: boolean
}

// 共通のprops（Image・Video・PDFで共有）
type CommonViewerProps = {
  file: FileForViewer
  scale: number
  rotation: number | undefined
  loaded: boolean
  width: number
  hasWidth: boolean
  setWidth: (value: number) => void
  scaleSteps: number[] | undefined
  functions: {
    scaleUp: () => void
    scaleDown: () => void
    handleClickScaleStep: (e: MouseEvent<HTMLButtonElement>) => void
    rotate: () => void
    handleLoaded: () => void
  }
  handleLoadError?: (error: unknown) => void
}

export const FileViewer: FC<Props> = ({
  file,
  scaleStep,
  scaleSteps,
  width: fixedWidth,
  onPassword,
  onLoadError,
  searchable = true,
}) => {
  const [scale, setScale] = useState(1)
  const [loaded, setLoaded] = useState(false)
  const [rotation, setRotation] = useState<number | undefined>(undefined)
  const [width, setWidth] = useState(fixedWidth ?? 0)

  const hasWidth = fixedWidth !== undefined

  const latest = useLatest({ scaleStep, rotation, onLoadError, onPassword })
  const hasOnLoadError = Boolean(onLoadError)
  const hasOnPassword = Boolean(onPassword)

  const functions = useMemo(() => {
    const calculateScale = (mode: 'add' | 'sub') => {
      const step = latest.scaleStep ?? defaultScaleStep

      // HINT: 小数を足し引きすると浮動小数点の誤差(0.6 - 0.2 = 0.39999999999999997 など)が出るため、
      // 有効桁数で丸めて取り除く
      setScale((currentScale) =>
        Number((mode === 'add' ? currentScale + step : currentScale - step).toPrecision(12)),
      )
    }

    return {
      scaleUp: () => calculateScale('add'),
      scaleDown: () => calculateScale('sub'),
      handleClickScaleStep: (e: MouseEvent<HTMLButtonElement>) =>
        setScale(Number(e.currentTarget.value)),
      rotate: () => {
        // HINT: react-pdf側のAnnotationLayer.cssではマイナスの回転に対応しておらず、また0, 90, 180, 270度のみ対応しているため、-90度の場合は+270度として扱う
        const currentRotation = latest.rotation ?? 0
        setRotation(currentRotation === 0 ? 270 : currentRotation - 90)
      },
      handleLoaded: () => {
        setLoaded(true)
      },
      handleLoadError: hasOnLoadError ? (error: unknown) => latest.onLoadError?.(error) : undefined,
      handlePassword: hasOnPassword
        ? (...rest: Parameters<NonNullable<typeof onPassword>>) => latest.onPassword?.(...rest)
        : undefined,
    }
  }, [hasOnLoadError, hasOnPassword, latest])

  const commonAttrs = {
    file,
    scale,
    rotation,
    loaded,
    width,
    hasWidth,
    setWidth,
    scaleSteps,
    functions,
    handleLoadError: functions.handleLoadError,
  }

  if (file.contentType === 'application/pdf') {
    return (
      <PDFFileViewer
        {...commonAttrs}
        searchable={searchable}
        setRotation={setRotation}
        handlePassword={functions.handlePassword}
      />
    )
  }

  if (file.contentType.startsWith('video/')) {
    return <VideoFileViewer {...commonAttrs} />
  }

  return <ImageFileViewer {...commonAttrs} />
}

const PDFFileViewer: FC<
  CommonViewerProps & {
    setRotation: (value: number | undefined) => void
    handlePassword?: OnPasswordType
    searchable: boolean
  }
> = ({
  file,
  scale,
  rotation,
  loaded,
  width,
  hasWidth,
  setWidth,
  scaleSteps,
  functions,
  setRotation,
  handlePassword,
  handleLoadError,
  searchable,
}) => {
  const search = usePDFSearch(file.url)

  return (
    <ActualFileViewer
      scale={scale}
      loaded={loaded}
      scaleSteps={scaleSteps}
      searchController={searchable ? <SearchController search={search} /> : undefined}
      hasWidth={hasWidth}
      functions={functions}
      setWidth={setWidth}
    >
      <PDFViewer
        scale={scale}
        rotation={rotation}
        file={file}
        search={searchable ? search : undefined}
        width={width}
        handleLoad={functions.handleLoaded}
        handlePDFLoaded={setRotation}
        handlePassword={handlePassword}
        handleLoadError={handleLoadError}
      />
    </ActualFileViewer>
  )
}

const ImageFileViewer: FC<CommonViewerProps> = ({
  file,
  scale,
  rotation,
  loaded,
  width,
  hasWidth,
  setWidth,
  scaleSteps,
  functions,
  handleLoadError,
}) => (
  <ActualFileViewer
    scale={scale}
    loaded={loaded}
    scaleSteps={scaleSteps}
    hasWidth={hasWidth}
    functions={functions}
    setWidth={setWidth}
  >
    {file.contentType.startsWith('image/') ? (
      <ImageViewer
        scale={scale}
        rotation={rotation}
        file={file}
        width={width}
        handleLoad={functions.handleLoaded}
        handleLoadError={handleLoadError}
      />
    ) : undefined}
  </ActualFileViewer>
)

const VideoFileViewer: FC<CommonViewerProps> = ({
  file,
  scale,
  loaded,
  width,
  hasWidth,
  setWidth,
  scaleSteps,
  functions,
  handleLoadError,
}) => (
  <ActualFileViewer
    scale={scale}
    loaded={loaded}
    scaleSteps={scaleSteps}
    // 回転すると再生コントロールも一緒に回転してしまうため、動画では回転させない
    rotatable={false}
    hasWidth={hasWidth}
    functions={functions}
    setWidth={setWidth}
  >
    <VideoViewer
      // 失敗後に別の動画へ切り替えたとき、エラーメッセージを残さないようにする
      key={file.url}
      scale={scale}
      file={file}
      width={width}
      handleLoad={functions.handleLoaded}
      handleLoadError={handleLoadError}
    />
  </ActualFileViewer>
)

const ActualFileViewer: FC<
  PropsWithChildren<
    Pick<
      CommonViewerProps,
      'scale' | 'loaded' | 'hasWidth' | 'setWidth' | 'scaleSteps' | 'functions'
    > & {
      rotatable?: boolean
      searchController?: ReactNode
    }
  >
> = ({
  scale,
  loaded,
  hasWidth,
  setWidth,
  scaleSteps,
  functions,
  rotatable = true,
  searchController,
  children,
}) => {
  const loading = children && !loaded

  const layoutEffectRef = useLayoutEffectRef(
    (node: HTMLElement | null) => {
      if (!node || hasWidth) {
        return
      }

      const resizeObserver = new ResizeObserver(() => {
        // HINT: clientWidthではなくoffsetWidthを使う。offsetWidthは境界ボックスのサイズで
        // 縦スクロールバーの出現/消失(clientWidthのみに影響する)の影響を受けないため、
        // 画像の高さがコンテナ境界付近にある場合のsetWidthの無限往復(ちらつき)を防げる。
        // 64px差し引くことでスクロールバー分(15px程度)の余白が確保されるため、
        // 画像とスクロールバーが重なることはない
        setWidth((node.offsetWidth ?? 0) - 64)
      })

      resizeObserver.observe(node)

      return () => {
        resizeObserver.disconnect()
      }
    },
    [hasWidth, setWidth],
  )

  return (
    <Scroller
      ref={layoutEffectRef}
      direction="both"
      className="shr-flex shr-h-full shr-w-full shr-flex-col shr-gap-2 shr-bg-scrim shr-bg-[radial-gradient(theme(textColor.black)_1px,_transparent_0)] shr-bg-[length:16px_16px]"
    >
      <div className="shr-sticky shr-start-0 shr-top-0 shr-z-[1] shr-flex shr-w-full shr-flex-shrink-0 shr-gap-0.5">
        <Controller
          scale={scale}
          scaleSteps={scaleSteps || defaultScaleSteps}
          rotatable={rotatable}
          searchController={searchController}
          functions={functions}
        />
      </div>
      <div className="shr-z-[0] shr-mx-auto shr-my-0 shr-box-border shr-flex shr-w-fit shr-flex-shrink-0 shr-grow shr-items-center shr-justify-center shr-px-2 shr-pb-2">
        {loading && (
          <div className="shr-pointer-events-none shr-fixed shr-inset-0 shr-flex shr-h-full shr-w-full shr-items-center shr-justify-center">
            <Loader type="light" />
          </div>
        )}
        <div className={loading ? 'shr-invisible' : ''}>
          {children || (
            <Localizer
              id="smarthr-ui/FileViewer/unsupportedFileText"
              defaultText="サポートされていない形式のファイルです。"
            />
          )}
        </div>
      </div>
    </Scroller>
  )
}

type ControllerProps = Pick<CommonViewerProps, 'scale' | 'functions'> & {
  scaleSteps: NonNullable<CommonViewerProps['scaleSteps']>
  rotatable: boolean
  searchController?: ReactNode
}

const Controller: FC<ControllerProps> = memo(
  ({ scale, scaleSteps, functions, rotatable, searchController }) => (
    <Cluster
      gap={0}
      align="end"
      className="shr-sticky shr-box-border shr-w-full shr-justify-center shr-bg-scrim shr-px-0.5 shr-shadow-layer-1"
    >
      {/* 操作ボタンを中央へ寄せるための空のスペーサー */}
      <div
        role="presentation"
        className="shr-grow shr-basis-[calc((45em_-_100%)*999)]"
        aria-hidden="true"
      />
      <Cluster
        inline
        className="shr-grow shr-basis-[calc((45em_-_100%)*999)] shr-items-center shr-justify-center shr-justify-self-center shr-py-0.5"
      >
        <Cluster gap={0}>
          <Button
            disabled={scale <= scaleSteps[0]}
            className="shr-rounded-r-none"
            onClick={functions.scaleDown}
          >
            <FaMagnifyingGlassMinusIcon
              alt={<Localizer id="smarthr-ui/FileViewer/scaleDownAlt" defaultText="縮小" />}
            />
          </Button>
          <DropdownMenuButton
            className="[&_.smarthr-ui-Button]:shr-rounded-none [&_.smarthr-ui-Button]:shr-border-x-[0]"
            trigger={
              <>
                <VisuallyHiddenText>
                  <Localizer id="smarthr-ui/FileViewer/scaleRateLabel" defaultText="拡大率" />
                </VisuallyHiddenText>
                {`${(scale * 100).toFixed(0)}%`}
              </>
            }
          >
            {scaleSteps.map((step) => (
              <Button key={step.toString()} value={step} onClick={functions.handleClickScaleStep}>
                {`${(step * 100).toFixed(0)}%`}
              </Button>
            ))}
          </DropdownMenuButton>
          <Button className="shr-rounded-l-none" onClick={functions.scaleUp}>
            <FaMagnifyingGlassPlusIcon
              alt={<Localizer id="smarthr-ui/FileViewer/scaleUpAlt" defaultText="拡大" />}
            />
          </Button>
        </Cluster>
        {rotatable && (
          <Button className="shr-p-0.75" onClick={functions.rotate}>
            <FaArrowRotateLeftIcon
              alt={<Localizer id="smarthr-ui/FileViewer/rotateAlt" defaultText="左回転" />}
            />
          </Button>
        )}
      </Cluster>
      {searchController ? (
        <div className="shr-min-w-0 shr-grow shr-basis-[calc((45em_-_100%)*999)] shr-justify-self-stretch shr-px-0.5 shr-pb-0.5">
          {searchController}
        </div>
      ) : (
        // 操作ボタンを中央へ寄せるための空のスペーサー
        <div
          role="presentation"
          className="shr-grow shr-basis-[calc((45em_-_100%)*999)]"
          aria-hidden="true"
        />
      )}
    </Cluster>
  ),
)
