export const authConfig = {
  clientId: import.meta.env.VITE_KEYCLOAK_CLIENT_ID,
  authorizationEndpoint: import.meta.env.VITE_KEYCLOAK_AUTHORIZATION_ENDPOINT,

  tokenEndpoint: import.meta.env.VITE_KEYCLOAK_TOKEN_ENDPOINT,
  redirectUri: import.meta.env.VITE_KEYCLOAK_REDIRECT_URL,
  scope: "openid profile email offline_access",
  onRefreshTokenExpire: (event) => event.logIn(),
};
