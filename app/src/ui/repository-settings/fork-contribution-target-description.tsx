import * as React from 'react'
import { ForkContributionTarget } from '../../models/workflow-preferences'
import { RepositoryWithForkedGitHubRepository } from '../../models/repository'

interface IForkSettingsDescription {
  readonly repository: RepositoryWithForkedGitHubRepository
  readonly forkContributionTarget: ForkContributionTarget
}

export function ForkSettingsDescription(props: IForkSettingsDescription) {
  // We can't use the getNonForkGitHubRepository() helper since we need to calculate
  // the value based on the temporary form state.
  const targetRepository =
    props.forkContributionTarget === ForkContributionTarget.Self
      ? props.repository.gitHubRepository
      : props.repository.gitHubRepository.parent

  return (
    <ul className="fork-settings-description">
      <li>
        指向以下目标的拉取请求： <strong>{targetRepository.fullName}</strong>{' '}
        将显示在拉取请求列表中。
      </li>
      <li>
        议题将在以下位置创建： <strong>{targetRepository.fullName}</strong>.
      </li>
      <li>
        “在 GitHub 上查看”将打开 <strong>{targetRepository.fullName}</strong>{' '}
        （在浏览器中）。
      </li>
      <li>
        新分支将基于 <strong>{targetRepository.fullName}</strong>的默认分支。
      </li>
      <li>
        用户和议题的自动补全将基于 <strong>{targetRepository.fullName}</strong>.
      </li>
    </ul>
  )
}
