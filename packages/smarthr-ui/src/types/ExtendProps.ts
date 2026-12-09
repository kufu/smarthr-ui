import type {
  ComponentPropsWithRef,
  ComponentPropsWithoutRef,
  ComponentType,
  ElementType,
} from 'react'

// HINT: as: true は as に任意の要素名・コンポーネントを許容する(型は連動しない)。
// as: 'element' はBaseの要素型をasの型にもする。ExtendElementPropsWith(out)Refでのみ指定でき、
// ref・イベントの型がasで指定した要素に連動する
type OptionsType = { as?: boolean | 'legacy'; omit?: PropertyKey }

type OmitKey<Options> = Options extends { omit: infer K extends PropertyKey } ? K : never
type AsOmitKey<Options> = Options extends { as: 'legacy' } ? 'as' : never

type AsProp<Options> = Options extends { as: 'legacy' }
  ? { as?: string | ComponentType<any> }
  : object

// HINT: 標準のOmit(Pick<T, Exclude<keyof T, K>>)はkeyof Tがunion型の共通キーしか
// 見ないため、Baseがdiscriminated unionの場合に各メンバー固有のプロパティを失ってしまう。
// `T extends any ? ... : never` という条件型でBaseをunionのメンバーごとに分配してから
// Omitを適用することで、絞り込み後の個別プロパティを保持する。
// OverrideもBase同様discriminated unionになりうるため、omitの適用には同じ理由でDistributiveOmitを使う
type DistributiveOmit<T, K extends PropertyKey> = T extends any ? Omit<T, K> : never

export type ExtendProps<Base, Override, Options extends OptionsType = object> = AsProp<Options> &
  DistributiveOmit<Override, AsOmitKey<Options> | OmitKey<Options>> &
  DistributiveOmit<Base, keyof Override | OmitKey<Options> | AsOmitKey<Options>>

export type ExtendElementPropsWithRef<
  Base extends ElementType,
  Override,
  Options extends OptionsType = object,
> = ExtendProps<
  ComponentPropsWithRef<Base>,
  Options extends { as: true } ? Override & { as?: Base } : Override,
  Options
>

export type ExtendElementPropsWithoutRef<
  Base extends ElementType,
  Override,
  Options extends OptionsType = object,
> = ExtendProps<
  ComponentPropsWithoutRef<Base>,
  Options extends { as: true } ? Override & { as?: Base } : Override,
  Options
>
