export const ROUTES = {
  home: '/',
  login: '/login',
  register: '/register',
  chat: '/chat',
  pantry: '/pantry',
  shoppingList: '/shopping-list',
  profile: '/profile',
} as const;

export const MAIN_NAV = [
  { to: ROUTES.pantry, label: 'Pantry' },
  { to: ROUTES.shoppingList, label: 'Shopping list' },
] as const;
