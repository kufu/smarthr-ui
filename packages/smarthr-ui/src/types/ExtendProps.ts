import type { ComponentPropsWithRef, ComponentPropsWithoutRef, ElementType } from 'react'

// HINT: asには許容する要素の型を渡す(例: as: 'div' | 'section'、ジェネリックなコンポーネントなら as: T)。
// ref・イベントの型をasに連動させたい場合は、BaseにもTを渡し、コンポーネント側もジェネリックにすること
type OptionsType = { as?: ElementType; omit?: PropertyKey }

type OmitKey<Options> = Options extends { omit: infer K extends PropertyKey } ? K : never
// HINT: asにジェネリックなTを渡しても条件型が保留にならないよう、中身ではなくキーの有無で判定する
type AsOmitKey<Options> = 'as' extends keyof Options ? 'as' : never
type AsProp<Options> = 'as' extends keyof Options ? { as?: Options['as' & keyof Options] } : object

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
> = ExtendProps<ComponentPropsWithRef<Base>, Override, Options>

export type ExtendElementPropsWithoutRef<
  Base extends ElementType,
  Override,
  Options extends OptionsType = object,
> = ExtendProps<ComponentPropsWithoutRef<Base>, Override, Options>
