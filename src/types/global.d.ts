export {}

export type Roles = 'admin' | 'user' | 'business'

declare global {
  interface CustomJwtSessionClaims {
    metadata: {
      role: Roles
    }
  }
}