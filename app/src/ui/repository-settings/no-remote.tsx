import * as React from 'react'
import { LinkButton } from '../lib/link-button'
import { CallToAction } from '../lib/call-to-action'

const HelpURL = 'https://help.github.com/articles/about-remote-repositories/'

interface INoRemoteProps {
  /** The function to call when the users chooses to publish. */
  readonly onPublish: () => void
}

/** The component for when a repository has no remote. */
export class NoRemote extends React.Component<INoRemoteProps, {}> {
  public render() {
    return (
      <CallToAction actionTitle="发布" onAction={this.props.onPublish}>
        <div className="no-remote-publish-message">
          将您的仓库发布到 GitHub。需要帮助？{' '}
          <LinkButton uri={HelpURL}>了解远程仓库。</LinkButton>
        </div>
      </CallToAction>
    )
  }
}
