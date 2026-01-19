import Keycloak from 'keycloak-js';

export const keycloak = Keycloak({
 url:  "https://testserver8.com/auth/",
    realm: "GradSiren-V2.0",
    clientId: "angular_client",
});

let initialized = false;

export async function initAuth() {
  if (initialized) return keycloak;
  initialized = true;

  await keycloak.init({
    onLoad: 'check-sso',
    pkceMethod: 'S256',
    silentCheckSsoRedirectUri:
      window.location.origin + '/assets/silent-check-sso.html'
  });

  window.dispatchEvent(
    new CustomEvent('auth:ready', { detail: getAuthState() })
  );

  return keycloak;
}

export function getAuthState() {
  return {
    authenticated: !!keycloak.authenticated,
    user: keycloak.tokenParsed || null,
    roles: keycloak.realmAccess
  ? keycloak.realmAccess.roles || []
  : []

  };
}

export function login() {
  keycloak.login();
}

export function logout() {
  keycloak.logout({ redirectUri: window.location.origin });
}
