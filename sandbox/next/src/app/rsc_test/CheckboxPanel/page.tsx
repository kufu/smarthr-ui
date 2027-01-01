import React from 'react'
import { CheckboxPanel } from 'smarthr-ui'

import { RSCChecker } from '../components/RSCChecker';
export default function CheckboxPanelPage() {
  return (
    <>
      <RSCChecker actualComponent={CheckboxPanel} />
      <CheckboxPanel label="label" />
    </>
  )
}
