export const encodeCursor = (createdAt: Date, id: string): string =>
  Buffer.from(`${createdAt.toISOString()}::${id}`, 'utf8').toString('base64url')

export const decodeCursor = (
  cursor: string,
): { readonly createdAt: Date; readonly id: string } | null => {
  try {
    const raw = Buffer.from(cursor, 'base64url').toString('utf8')
    const [iso, id] = raw.split('::')
    if (!iso || !id) {
      return null
    }
    return { createdAt: new Date(iso), id }
  } catch {
    return null
  }
}
