type GoogleProfile = {
  readonly sub: string
  readonly email: string
  readonly name: string
  readonly picture?: string
}

export const verifyGoogleIdToken = async (idToken: string): Promise<GoogleProfile> => {
  if (!idToken.startsWith('stub-')) {
    throw new Error('Invalid Google token in MVP stub mode')
  }

  const email = idToken.replace('stub-', '')
  return {
    sub: `google-${email}`,
    email,
    name: email.split('@')[0] ?? 'Member',
  }
}
