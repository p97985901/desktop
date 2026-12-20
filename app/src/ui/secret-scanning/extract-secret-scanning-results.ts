import type {
  ISecretLocation,
  ISecretScanResult,
} from './push-protection-error-dialog'
import { parseHTTPURL } from '../../lib/http-url'

/** Extracts detected secrets and their bypass destinations from Git remote text. */
export function extractSecretScanningResults(
  remoteMessage: string
): ReadonlyArray<ISecretScanResult> {
  const secretsRegex =
    /(?:^|\r?\n)[ \t]*—— (?<description>.*?) —+(?<details>[\s\S]*?)(?=\r?\n[ \t]*—— |$)/g

  const matches = [...remoteMessage.matchAll(secretsRegex)]

  const secrets: Array<ISecretScanResult> = []
  for (const match of matches) {
    if (match.groups === undefined || match.index === undefined) {
      continue
    }

    const { description, details } = match.groups
    const locationsIndex = details.indexOf('locations:')
    if (locationsIndex === -1) {
      log.warn('无法解析推送保护机密位置')
      return []
    }
    const locationDetails = details.slice(locationsIndex + '位置：'.length)
    const bypassURL = locationDetails.match(
      /^[ \t]*(?<url>[a-z][a-z0-9+.-]*:\/\/[^\r\n]*?) *$/im
    )?.groups?.url
    const parsedURL = bypassURL === undefined ? null : parseHTTPURL(bypassURL)
    if (parsedURL === null || parsedURL.protocol !== 'https:') {
      log.warn('无法解析 HTTPS 推送保护绕过 URL')
      return []
    }

    const locationsRegex =
      /- commit: (?<commitSha>[a-f0-9]{40})\s+path: (?<path>.*?):(?<lineNumber>\d+)/g
    const locationMatches = [...locationDetails.matchAll(locationsRegex)]
    if (locationMatches.length === 0) {
      log.warn('无法解析推送保护机密位置')
      return []
    }

    const locations: ISecretLocation[] = []

    locationMatches.forEach(locationMatch => {
      if (locationMatch.groups === undefined) {
        return
      }
      const { commitSha, path, lineNumber } = locationMatch.groups
      locations.push({
        commitSha,
        path,
        lineNumber: parseInt(lineNumber, 10),
      })
    })

    secrets.push({
      id: parsedURL.pathname.split('/').pop() || '',
      description,
      bypassURL: parsedURL.href,
      locations,
      requiresApproval: !!match.at(0)?.includes('申请豁免'),
    })
  }

  return secrets
}
