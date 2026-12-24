import { userEvent, within } from 'storybook/test'

import { EnvironmentProvider } from '../../../hooks/client/useEnvironment'
import { AppHeader } from '../AppHeader'

import { args } from './args'

import type { Meta, StoryObj } from '@storybook/react-vite'

// DropdownContentはrequestAnimationFrame経由でフォーカスを当てるため、
// スナップショット撮影前にその発火を待つ
const waitForAnimationFrame = () =>
  new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve())
  })

const meta = {
  title: 'Components/AppHeader/VRT',
  component: AppHeader,
  args,
  decorators: [
    (Story) => (
      <div style={{ height: '700px' }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof AppHeader>

export default meta

type Story = StoryObj<typeof meta>

export const VRTNameOnly: Story = {
  args: {
    userInfo: {
      email: 'smarthr@example.com',
      empCode: null,
      firstName: '須磨',
      lastName: '栄子',
      accountUrl: 'https://example.com',
    },
  },
}

export const VRTEmpCodeOnly: Story = {
  args: {
    userInfo: {
      email: 'smarthr@example.com',
      empCode: '001',
      firstName: null,
      lastName: null,
      accountUrl: 'https://example.com',
    },
  },
}

export const VRTEmailOnly: Story = {
  args: {
    userInfo: {
      email: 'smarthr@example.com',
      empCode: null,
      firstName: null,
      lastName: null,
      accountUrl: 'https://example.com',
    },
  },
}

export const VRTNoUserInfo: Story = {
  args: {
    userInfo: {
      email: null,
      empCode: null,
      firstName: null,
      lastName: null,
      accountUrl: 'https://example.com',
    },
  },
}

export const VRTSingleTenant: Story = {
  args: {
    tenants: [
      {
        id: 'tenant-1',
        name: '株式会社テストテナント壱',
      },
    ],
  },
}

export const VRTNoNavigations: Story = {
  args: {
    navigations: undefined,
  },
}

export const VRTFixedMobile: Story = {
  render: (props) => (
    <EnvironmentProvider environment={{ mobile: true }}>
      <AppHeader {...props} />
    </EnvironmentProvider>
  ),
}

export const VRTTenant: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(
      canvas.getByRole('button', { name: '株式会社テストテナント壱 候補を開く' }),
    )
    await waitForAnimationFrame()
  },
}

export const VRTLauncher: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'アプリ' }))
    await waitForAnimationFrame()
  },
}

export const VRTLauncherLoading: Story = {
  args: {
    // HINT: 解決しない Promise を返して loading 状態を固定する
    fetchFeatures: () => new Promise(() => {}),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    canvas.getByRole('button', { name: 'アプリ' }).click()
    // HINT: ランチャーは Dropdown のポータル（document.body 直下）に描画されるため body から参照する
    await within(canvasElement.ownerDocument.body).findByText('処理中')
  },
}

export const VRTLauncherError: Story = {
  args: {
    fetchFeatures: () => Promise.reject(new Error('failed')),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    canvas.getByRole('button', { name: 'アプリ' }).click()
    await within(canvasElement.ownerDocument.body).findByText(/アプリ一覧の読み込みに失敗しました/)
  },
}

export const VRTReleaseNote: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'リリースノート' }))
    await waitForAnimationFrame()
  },
}

export const VRTReleaseNoteLoading: Story = {
  args: {
    releaseNote: {
      loading: true,
      links: [],
      indexUrl: 'https://example.com',
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'リリースノート' }))
    await waitForAnimationFrame()
  },
}

export const VRTReleaseNoteError: Story = {
  args: {
    releaseNote: {
      error: true,
      links: [],
      indexUrl: 'https://example.com',
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'リリースノート' }))
    await waitForAnimationFrame()
  },
}

export const VRTSetting: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: '栄子 須磨（001）' }))
    await waitForAnimationFrame()
  },
}

export const VRTNavigationDropdown: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'ドロップダウン 候補を開く' }))
    await waitForAnimationFrame()
  },
}

export const VRTNavigationDropdownGroup: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'グループ 候補を開く' }))
    await waitForAnimationFrame()
  },
}

export const VRTLocaleJaEasy: Story = {
  globals: {
    locale: 'ja-easy',
  },
}

export const VRTLocaleEnUs: Story = {
  globals: {
    locale: 'en-us',
  },
}

export const VRTLocalePt: Story = {
  globals: {
    locale: 'pt',
  },
}

export const VRTLocaleVi: Story = {
  globals: {
    locale: 'vi',
  },
}

export const VRTLocaleKo: Story = {
  globals: {
    locale: 'ko',
  },
}

export const VRTLocaleZhCn: Story = {
  globals: {
    locale: 'zh-cn',
  },
}

export const VRTLocaleZhTw: Story = {
  globals: {
    locale: 'zh-tw',
  },
}

export const VRTLocaleIdId: Story = {
  globals: {
    locale: 'id-id',
  },
}
