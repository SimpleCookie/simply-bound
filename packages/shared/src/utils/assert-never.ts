export const assertNever = (value: never, context: string): never => {
  throw new Error(`Unexpected variant in ${context}: ${JSON.stringify(value)}`)
}
