import * as React from 'react'
import { copilotAppMarketingUrl } from '../../lib/copilot-app'
import { Dialog, DialogContent, DefaultDialogFooter } from '../dialog'
import { LinkButton } from '../lib/link-button'

interface ICopilotAppNotFoundDialogProps {
  readonly onDismissed: () => void
  readonly showPreferencesDialog: () => void
}

/** Help the user install or configure GitHub Copilot when it cannot be found. */
export class CopilotAppNotFoundDialog extends React.Component<ICopilotAppNotFoundDialogProps> {
  private onShowPreferences = () => {
    this.props.onDismissed()
    this.props.showPreferencesDialog()
  }

  public render() {
    return (
      <Dialog
        id="copilot-app"
        title="GitHub Copilot"
        onDismissed={this.props.onDismissed}
        onSubmit={this.props.onDismissed}
      >
        <DialogContent>
          <p>
            在您的机器上找不到 GitHub Copilot 应用。通过以下方式，体验原生构建在
            GitHub 上的智能体驱动开发：{' '}
            <LinkButton uri={copilotAppMarketingUrl}>
              下载 GitHub Copilot
            </LinkButton>
            .
          </p>
          <p>
            已经安装了？告诉我们登录界面的位置——{' '}
            <LinkButton onClick={this.onShowPreferences}>偏好设置</LinkButton>.
          </p>
        </DialogContent>
        <DefaultDialogFooter />
      </Dialog>
    )
  }
}
