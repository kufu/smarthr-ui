'use client' // eslint-disable-line local-rules/require-client

import { type FC, memo, useContext } from 'react'

import { Localizer } from '../../../../intl'
import { tv } from '../../../../libs/tv'
import { OpenInNewTabIcon } from '../../../Icon'
import { Center, Stack } from '../../../Layout'
import { Loader } from '../../../Loader'
import { SafeBrowserTranslation } from '../../../SafeBrowserTranslation'
import { TextLink } from '../../../TextLink'

import { ReleaseNoteContext } from './ReleaseNoteContext'

import type { HeaderProps } from '../../types'

const classNameGenerator = tv({
  slots: {
    anchor: [
      'shr-text-base shr-text-link shr-shadow-none [&&]:shr-underline',
      '[&&]:hover:shr-no-underline',
    ],
    icon: ['shr-ms-0.5'],
    indexLinkWrapper: ['shr-mt-2 shr-text-end'],
    indexLinkAnchor: [
      'shr-text-base shr-text-link shr-shadow-none [&&]:shr-no-underline',
      '[&&]:hover:shr-underline',
    ],
  },
})

const CLASS_NAMES = (() => {
  const { anchor, icon, indexLinkWrapper, indexLinkAnchor } = classNameGenerator()

  return {
    anchor: anchor(),
    icon: icon(),
    indexLinkWrapper: indexLinkWrapper(),
    indexLinkAnchor: indexLinkAnchor(),
  }
})()

export const ReleaseNote = memo(() => {
  const { releaseNote } = useContext(ReleaseNoteContext)

  return releaseNote ? <ActualReleaseNote data={releaseNote} /> : null
})

const ActualReleaseNote: FC<{
  data: Exclude<Required<HeaderProps>['releaseNote'], null>
}> = ({ data }) => (
  <div>
    {data.loading ? (
      <Center>
        <Loader />
      </Center>
    ) : data.error ? (
      <SafeBrowserTranslation>
        <Localizer
          id="smarthr-ui/AppHeader/releaseNotesLoadError"
          defaultText={`リリースノートの読み込みに失敗しました。
時間をおいて、やり直してください。`}
        />
      </SafeBrowserTranslation>
    ) : (
      <Stack>
        {data.links.slice(0, 5).map((link) => (
          <div key={link.url}>
            <TextLink
              href={link.url}
              target="_blank"
              rel="noopener"
              referrerPolicy="no-referrer-when-downgrade"
              className={CLASS_NAMES.anchor}
              suffix={<OpenInNewTabIcon className={CLASS_NAMES.icon} />}
            >
              {link.title}
            </TextLink>
          </div>
        ))}
      </Stack>
    )}

    <div className={CLASS_NAMES.indexLinkWrapper}>
      <TextLink
        href={data.indexUrl}
        target="_blank"
        rel="noopener"
        referrerPolicy="no-referrer-when-downgrade"
        className={CLASS_NAMES.indexLinkAnchor}
        suffix={<OpenInNewTabIcon className={CLASS_NAMES.icon} />}
      >
        <Localizer
          id="smarthr-ui/AppHeader/seeAllReleaseNotes"
          defaultText="すべてのリリースノートを見る"
        />
      </TextLink>
    </div>
  </div>
)
