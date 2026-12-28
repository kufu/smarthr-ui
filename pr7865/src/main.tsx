import { createRoot } from 'react-dom/client'
import { IntlProvider } from 'smarthr-ui'
import 'smarthr-ui/smarthr-ui.css'

import { App } from './App'

createRoot(document.getElementById('root')!).render(
  <IntlProvider locale="ja">
    <App />
  </IntlProvider>,
)
