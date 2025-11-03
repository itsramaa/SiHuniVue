export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials extends LoginCredentials {
  username: string
  password_confirmation: string
}

export interface Authenticated {
  id: string
  username: string
  email: string
  token: string
}
