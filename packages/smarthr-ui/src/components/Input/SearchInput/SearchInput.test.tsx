import { render, screen } from '@testing-library/react'
import { userEvent } from '@testing-library/user-event'

import { IntlProvider } from '../../../intl'

import { SearchInput } from './SearchInput'

describe('SearchInput', () => {
  it('defaultValue のみ指定した場合(非制御)、初期値が表示される', () => {
    render(
      <IntlProvider locale="ja">
        <SearchInput name="search" defaultValue="検索ワード" tooltipMessage="ヒント" />
      </IntlProvider>,
    )

    expect(screen.getByRole('textbox')).toHaveValue('検索ワード')
  })

  it('defaultValue のみ指定した場合(非制御)、ユーザー入力で値が更新される', async () => {
    const user = userEvent.setup()

    render(
      <IntlProvider locale="ja">
        <SearchInput name="search" defaultValue="検索ワード" tooltipMessage="ヒント" />
      </IntlProvider>,
    )

    const input = screen.getByRole('textbox')
    await user.type(input, '追加')

    expect(input).toHaveValue('検索ワード追加')
  })

  it('検索アイコンの代替テキストが、入力要素のアクセシブルネームになる', () => {
    render(
      <IntlProvider locale="ja">
        <SearchInput name="search" tooltipMessage="ヒント" />
      </IntlProvider>,
    )

    expect(screen.getByRole('textbox')).toHaveAccessibleName('検索')
  })

  it('aria-labelを指定した場合、その内容が入力要素のアクセシブルネームになる', () => {
    render(
      <IntlProvider locale="ja">
        <SearchInput name="search" aria-label="従業員を検索" tooltipMessage="ヒント" />
      </IntlProvider>,
    )

    expect(screen.getByRole('textbox')).toHaveAccessibleName('従業員を検索')
  })

  it('label要素を出力しない(subActionAreaなどの操作可能な要素を、label要素の中に含めないため)', () => {
    render(
      <IntlProvider locale="ja">
        <SearchInput
          name="search"
          tooltipMessage="ヒント"
          subActionArea={<button type="button">クリア</button>}
        />
      </IntlProvider>,
    )

    expect(document.querySelector('label')).toBeNull()
    expect(screen.getByRole('button', { name: 'クリア' }).closest('label')).toBeNull()
  })

  it('検索アイコンをクリックすると、入力要素にフォーカスが移る', async () => {
    const user = userEvent.setup()

    render(
      <IntlProvider locale="ja">
        <SearchInput name="search" tooltipMessage="ヒント" />
      </IntlProvider>,
    )

    await user.click(document.querySelector('.smarthr-ui-Input-prefix')!)

    expect(screen.getByRole('textbox')).toHaveFocus()
  })

  it('subActionAreaの要素をクリックしても、入力要素にフォーカスが移らない', async () => {
    const user = userEvent.setup()

    render(
      <IntlProvider locale="ja">
        <SearchInput
          name="search"
          tooltipMessage="ヒント"
          subActionArea={<button type="button">クリア</button>}
        />
      </IntlProvider>,
    )

    await user.click(screen.getByRole('button', { name: 'クリア' }))

    expect(screen.getByRole('textbox')).not.toHaveFocus()
  })

  it('variant="ai"の場合、検索アイコンがグラデーション表示になること', () => {
    render(
      <IntlProvider locale="ja">
        <SearchInput name="search" variant="ai" />
      </IntlProvider>,
    )

    expect(document.querySelector('svg linearGradient')).toBeInTheDocument()
  })
})
