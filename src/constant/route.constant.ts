export const ROUTE = {
  HOME: "/",
  SIGN_IN: "/signin",
  SIGN_UP: "/signup",
  TRANSACTION: "/transaction",
  TRANSACTION_CREATE: "/transaction/create",
  TRANSACTION_DUPLICATE: (id: string) => `/transaction/${id}/create/`,
  TRANSACTION_EDIT: (id: string) => `/transaction/${id}/edit/`,
} as const;

export const PROTECTED_ROUTE: RegExp[] = [/\/transaction\/?.*/] as const;

export const GUEST_ROUTE: RegExp[] = [/\/signin/, /\/signup/] as const;
