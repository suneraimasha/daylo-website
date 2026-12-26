const repo = 'suneraimasha/daylo-website';
const base = 'https://github.com/' + repo + '/releases';
export const latestPage = base + '/latest';
export const latestApi = 'https://api.github.com/repos/' + repo + '/releases/latest';

export function officialRelease(data: unknown) {
  if (!data || typeof data !== 'object') return null;
  const { tag_name: tag, draft, prerelease, assets } = data as Record<string, unknown>;
  if (draft !== false || prerelease !== false || !Array.isArray(assets) ||
      typeof tag !== 'string' || !/^v(?:0|[1-9]\d{0,7})(?:\.(?:0|[1-9]\d{0,7})){2}$/.test(tag)) return null;
  const name = 'Daylo-' + tag + '.apk';
  const url = base + '/download/' + tag + '/' + name;
  const matches = assets.filter(asset => asset?.name === name);
  if (matches.length !== 1) return null;
  const file = matches[0];
  if (file.state !== 'uploaded' || file.browser_download_url !== url ||
      !Number.isSafeInteger(file.size) || file.size <= 0 || file.size > 250000000 ||
      typeof file.digest !== 'string' || !/^sha256:[a-f0-9]{64}$/.test(file.digest)) return null;
  return { url, tag, notes: base + '/tag/' + tag, size: (file.size / 1000000).toFixed(2), sha: file.digest.slice(7) };
}
