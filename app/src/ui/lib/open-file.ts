import { shell } from '../../lib/app-shell'
import { Dispatcher } from '../dispatcher'
import { getDefaultFileAction } from './default-file-action'

/**
 * Opens a repository file with its default program, or reveals it when default
 * opening is restricted.
 */
export async function openFile(
  fullPath: string,
  dispatcher: Dispatcher
): Promise<void> {
  if (getDefaultFileAction(fullPath) === 'reveal') {
    await shell.showItemInFolder(fullPath)
    return
  }

  const errorMessage = await shell.openPath(fullPath)

  if (errorMessage !== '') {
    const error = {
      name: 'no-external-program',
      message: `无法打开文件 ${fullPath} 在外部程序中打开。请检查是否已为此文件扩展名关联程序`,
    }
    await dispatcher.postError(error)
  }
}
