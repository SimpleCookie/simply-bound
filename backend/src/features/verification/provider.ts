export type VerificationStartInput = {
  readonly userId: string
}

export type VerificationProvider = {
  readonly providerKey: 'bankid-stub'
  start(input: VerificationStartInput): Promise<{ readonly externalReference: string }>
}

export const bankIdStubProvider: VerificationProvider = {
  providerKey: 'bankid-stub',
  async start(input) {
    return {
      externalReference: `bankid-stub-${input.userId}-${String(Date.now())}`,
    }
  },
}
