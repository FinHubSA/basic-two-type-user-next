export {}

export type Roles = 'admin' | 'user' | 'business'

declare global {
  interface CustomJwtSessionClaims {
    metadata: {
      t_and_cs?: boolean
      role: Roles
    }
  }
}