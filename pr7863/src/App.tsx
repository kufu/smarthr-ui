import { useForm } from '@conform-to/react'
import { parseWithZod } from '@conform-to/zod/v4'
import { useState } from 'react'
import {
  Button,
  Cluster,
  FormControl,
  Heading,
  Input,
  MultiCombobox,
  RadioButton,
  SingleCombobox,
  Stack,
  Text,
} from 'smarthr-ui'
import { z } from 'zod'

import { VERSION } from './version'

const schema = z.object({
  route: z.string({ error: '経路を選択してください' }),
  departments: z.array(z.string()).min(1, '部署を選択してください'),
  title: z.string({ error: 'タイトルを入力してください' }),
})

const routes = [
  { label: '経路A', value: 'route-a' },
  { label: '経路B', value: 'route-b' },
]
const departments = [
  { label: '人事部', value: 'hr' },
  { label: '開発部', value: 'dev' },
]

type Timing = 'onInput' | 'onBlur'

const timings: Array<{ value: Timing; label: string }> = [
  { value: 'onInput', label: '送信時に検証し、エラーの後は値が変わるたびに再検証する' },
  { value: 'onBlur', label: 'フォーカスが外れたときに検証する' },
]

const DemoForm = ({ timing }: { timing: Timing }) => {
  const [submitted, setSubmitted] = useState('')
  const [form, fields] = useForm({
    shouldValidate: timing === 'onBlur' ? 'onBlur' : 'onSubmit',
    shouldRevalidate: timing,
    onValidate: ({ formData }) => parseWithZod(formData, { schema }),
    onSubmit: (e, { formData }) => {
      e.preventDefault()
      setSubmitted(JSON.stringify([...formData.entries()]))
    },
  })

  return (
    <form id={form.id} onSubmit={form.onSubmit} noValidate>
      <Stack>
        <FormControl label="経路（SingleCombobox）" errorMessages={fields.route.errors}>
          <SingleCombobox name={fields.route.name} items={routes} width="20em" />
        </FormControl>
        <FormControl label="部署（MultiCombobox）" errorMessages={fields.departments.errors}>
          <MultiCombobox name={fields.departments.name} items={departments} width="20em" />
        </FormControl>
        <FormControl label="タイトル（Input。比較用）" errorMessages={fields.title.errors}>
          <Input name={fields.title.name} width="20em" />
        </FormControl>
        <Cluster align="center">
          <Button type="submit" variant="primary">
            送信
          </Button>
          {submitted && <Text>送信内容: {submitted}</Text>}
        </Cluster>
      </Stack>
    </form>
  )
}

export const App = () => {
  const [timing, setTiming] = useState<Timing>(
    new URLSearchParams(location.search).get('timing') === 'onBlur' ? 'onBlur' : 'onInput',
  )

  return (
    <main style={{ padding: '1.5rem', maxWidth: '640px' }}>
      <Stack>
        <Heading>Combobox × Conform: {VERSION}</Heading>
        <Stack gap={0.5}>
          {timings.map(({ value, label }) => (
            <RadioButton
              key={value}
              name="timing"
              checked={timing === value}
              onChange={() => setTiming(value)}
            >
              {label}
            </RadioButton>
          ))}
        </Stack>
        <DemoForm key={timing} timing={timing} />
      </Stack>
    </main>
  )
}
