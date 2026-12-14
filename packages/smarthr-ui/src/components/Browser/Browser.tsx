import { type ChangeEvent, type FC, type KeyboardEventHandler, useMemo } from 'react'
import { tv } from 'tailwind-variants'

import { useLatest } from '../../hooks/useLatest'

import { BrowserColumn } from './BrowserColumn'
import { ItemNode, type ItemNodeLike, RootNode } from './models'
import { getElementIdFromNode } from './utils'

import type { ExtendElementPropsWithRef } from '../../types'

const classNameGenerator = tv({
  slots: {
    wrapper: ['smarthr-ui-Browser', 'shr-flex'],
    column: ['shr-min-w-[13em] shr-list-none', '[&_+_&]:shr-border-l-shorthand'],
  },
  variants: {
    isSingleColumn: {
      true: {
        column: 'shr-max-w-[theme(width.1/3)]',
      },
      false: {
        column: 'last:shr-grow',
      },
    },
  },
})

type Props = ExtendElementPropsWithRef<
  'div',
  {
    /** 表示する item の配列 */
    items: ItemNodeLike[]
    /** 選択中の item の値 */
    value?: string
    /** 選択された際に呼び出されるコールバック。第一引数に item の value を取る。 */
    onSelectItem?: (value: string) => void
  }
>

export const Browser: FC<Props> = ({ value, items, onSelectItem, className, ...rest }) => {
  // eslint-disable-next-line smarthr/best-practice-for-unstable-dependencies
  const rootNode = useMemo(() => RootNode.from({ children: items }), [items])
  const selectedNode = useMemo(
    () => (value && rootNode.findByValue(value)) || rootNode.getFirstChild(),
    [rootNode, value],
  )
  const columns = useMemo(() => rootNode.toViewData(selectedNode?.value), [rootNode, selectedNode])

  const isSingleColumn = columns.length === 1
  const classNames = useMemo(() => {
    const { wrapper, column } = classNameGenerator()

    return {
      wrapper: wrapper({ className }),
      column: column({ isSingleColumn }),
    }
  }, [isSingleColumn, className])

  const selectedPath = useMemo(() => {
    if (!selectedNode) return []
    return [...selectedNode.getAncestors().map((n) => n.value), selectedNode.value]
  }, [selectedNode])

  const latest = useLatest({ onSelectItem, selectedNode })
  const hasOnSelectItem = Boolean(onSelectItem)

  const functions = useMemo(() => {
    const handleDelegateKeyDown: KeyboardEventHandler = (e) => {
      const currentNode = latest.selectedNode

      if (!currentNode) {
        return
      }

      let target: ItemNode | undefined = undefined

      switch (e.key) {
        case 'ArrowUp': {
          target = currentNode.getPrev() ?? currentNode.parent?.getLastChild()

          break
        }
        case 'ArrowDown': {
          target = currentNode.getNext() ?? currentNode.parent?.getFirstChild()

          break
        }
        case 'ArrowLeft': {
          const node = currentNode.parent

          if (node instanceof ItemNode) {
            target = node
          }

          break
        }
        case 'ArrowRight':
        case 'Enter':
        case ' ': {
          target = currentNode.getFirstChild()

          break
        }
      }

      if (target) {
        e.preventDefault()
        latest.onSelectItem?.(target.value)
        document.getElementById(getElementIdFromNode(target.value))?.focus()
      }
    }

    return {
      handleDelegateKeyDown,
      handleChangeInput: hasOnSelectItem
        ? (e: ChangeEvent<HTMLInputElement>) => {
            latest.onSelectItem?.(e.currentTarget.value)
          }
        : undefined,
    }
  }, [hasOnSelectItem, latest])

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions
    <div
      {...rest}
      role="application"
      className={classNames.wrapper}
      onKeyDown={functions.handleDelegateKeyDown}
    >
      {columns.map((colItems, index) => (
        <BrowserColumn
          key={index}
          value={selectedPath[index]}
          index={index}
          className={classNames.column}
          handleChangeInput={functions.handleChangeInput}
          items={colItems}
        />
      ))}
    </div>
  )
}
