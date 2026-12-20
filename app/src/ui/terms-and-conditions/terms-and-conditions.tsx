import * as React from 'react'
import { Dialog, DialogContent, DefaultDialogFooter } from '../dialog'
import { LinkButton } from '../lib/link-button'

interface ITermsAndConditionsProps {
  /** A function called when the dialog is dismissed. */
  readonly onDismissed: () => void
}

const contact = 'https://github.com/contact'
const logos = 'https://github.com/logos'
const privacyStatement =
  'https://help.github.com/articles/github-privacy-statement/'
const license = 'https://creativecommons.org/licenses/by/4.0/'

export class TermsAndConditions extends React.Component<
  ITermsAndConditionsProps,
  {}
> {
  public render() {
    return (
      <Dialog
        id="terms-and-conditions"
        title="GitHub 开源应用条款与条件"
        onSubmit={this.props.onDismissed}
        onDismissed={this.props.onDismissed}
      >
        <DialogContent>
          <p>
            这些 GitHub 开源应用条款与条件（“应用条款”）是您（个人或代表实体）与
            GitHub, Inc. 就您使用 GitHub 的应用（例如 GitHub
            Desktop™）及相关文档（“软件”）达成的法律协议。这些应用条款适用于本软件的可执行代码版本。本软件源代码另行依据开源软件许可协议免费提供。如果您不同意这些应用条款的全部条款，请勿下载、安装、使用或复制本软件。
          </p>

          <h2>连接 GitHub</h2>

          <p>
            如果您将本软件配置为与 GitHub.com 网站或 GitHub Enterprise Server
            实例配合工作，您的使用还将受适用的 GitHub.com 网站服务条款和/或您的
            GitHub Enterprise 实例许可协议（“GitHub 条款”）的约束。
          </p>

          <p>
            任何违反适用 GitHub
            条款而使用本软件的行为，也将构成对这些应用条款的违反。
          </p>

          <h2>开源许可证与声明</h2>

          <p>
            本软件的开源许可证包含在随软件一起提供的“开源声明”文档中。该文档还包含所有适用开源许可证的副本。
          </p>

          <p>
            在开源组件的许可条款要求 GitHub
            必须就本软件提供源代码的情况下，您可通过以下方式联系 GitHub
            行使该权利： <LinkButton uri={contact}>联系</LinkButton>.
          </p>

          <p>
            除非您与 GitHub
            以书面另行约定，您的协议将至少始终包含这些应用条款。本软件源代码的开源软件许可构成单独的书面协议。在开源软件许可明确取代这些应用条款的有限情况下，开源许可证将管辖您对本软件或特定包含组件的使用。
          </p>

          <h2>GitHub 徽标</h2>

          <p>
            本软件包含的许可授权不包括 GitHub
            的商标，其中包括软件徽标设计。GitHub
            保留其所有商标和版权权利。GitHub
            的徽标包括，例如“logos”文件夹中文件名包含“logo”的样式化设计。
          </p>

          <p>
            GitHub、GitHub Desktop、GitHub for Mac、GitHub for
            Windows、Atom、Octocat 及相关 GitHub 徽标和/或样式化名称是 GitHub
            的商标。除 GitHub 徽标与使用政策允许的情形外，您同意未经 GitHub
            事先书面许可，不得以任何方式展示或使用这些商标：{' '}
            <LinkButton uri={logos}>logos</LinkButton>.
          </p>

          <h2>隐私</h2>

          <p>
            本软件可能收集个人信息。您可以在设置面板中控制软件收集的信息。如果本软件代表
            GitHub 收集个人信息，GitHub 将按照以下规定处理这些信息：
            <LinkButton uri={privacyStatement}>GitHub 隐私声明</LinkButton>.
          </p>

          <h2>附加服务</h2>

          <h3>自动更新服务</h3>

          <p>
            本软件可能包含自动更新服务（“服务”）。如果您选择使用该服务，或下载的软件自动启用了该服务，GitHub
            将在新版本可用时自动更新本软件。
          </p>

          <h3>免责声明与责任限制</h3>

          <p>
            本服务按“现状”提供，不作任何明示或默示的保证。您使用本服务须自行承担风险。GitHub
            不保证：(i) 本服务将满足您的特定要求；(ii)
            本服务与任何特定平台完全兼容；(iii)
            本服务将不间断、及时、安全或无错误；(iv)
            从本服务获得的结果将准确或可靠；(v)
            您通过本服务购买的任何产品、服务、信息或其他材料的质量将满足您的期望；或
            (vi) 本服务中的任何错误都将被修正。
          </p>

          <p>
            您明确理解并同意，对于因与本服务相关的任何直接、间接、附带、特殊、后果性或惩罚性损害，包括但不限于利润、商誉、使用、数据或其他无形损失（即使
            GitHub 已被告知可能发生此类损害），GitHub 概不负责，例如：(i)
            使用或无法使用本服务；(ii)
            通过本服务购买或获得的任何商品、数据、信息或服务的采购成本；(iii)
            未经授权访问或更改您的传输或数据；(iv)
            本服务中任何第三方对服务所做的陈述或行为；或 (v)
            与本服务相关的任何其他事项。
          </p>

          <p>
            GitHub
            保留随时修改或终止服务（或其任何部分）的权利，无需另行通知。GitHub
            不对服务的任何价格变更、暂停或终止向您或任何第三方负责。
          </p>

          <h2>杂项</h2>

          <ol>
            <li>
              不弃权。GitHub
              未能行使或强制执行这些应用条款中的任何权利或条款，不构成对该权利或条款的放弃。
            </li>

            <li>
              完整协议。这些应用条款连同任何适用的隐私声明，构成您与 GitHub
              之间就您使用本软件的完整协议，并取代您与 GitHub
              之间此前任何协议（包括但不限于此前任何版本的应用条款）。
            </li>

            <li>
              管辖法律。您同意，这些应用条款及您对本软件的使用受加利福尼亚州法律管辖，且与本软件相关的任何争议必须在位于加州旧金山或附近的有管辖权的法庭提起。
            </li>

            <li>
              第三方包。本软件支持可能修改、添加、移除或改变本软件功能的第三方“包”。这些包不受这些应用条款的约束，并可能包含约束您对该特定包使用的许可。
            </li>

            <li>
              不得修改；完整协议。仅可通过经 GitHub
              授权代表签字的书面修正案，或通过 GitHub
              发布修订版本的方式修改这些应用条款。这些应用条款连同任何适用的开源许可证与声明以及
              GitHub
              隐私声明，构成您与我们之间协议的完整且排他的陈述。这些应用条款取代任何口头或书面的提案以及您与
              GitHub 之间与这些条款主题相关的其他通信。
            </li>

            <li>
              许可政策。本应用条款采用以下许可发布：{' '}
              <LinkButton uri={license}>Creative Commons 署名许可</LinkButton>
              。您可以在 Creative Commons 许可证条款下自由使用它。
            </li>

            <li>
              联系我们。如对这些应用条款有任何问题，请发送至{' '}
              <LinkButton uri={contact}>support@github.com</LinkButton>.
            </li>
          </ol>
        </DialogContent>

        <DefaultDialogFooter />
      </Dialog>
    )
  }
}
