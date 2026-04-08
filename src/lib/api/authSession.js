let session = {
  getAccessToken: () => null,
  getRefreshToken: () => null,
  setTokens: () => {},
  clearAuth: () => {},
};

export function configureAuthSession(next) {
  session = { ...session, ...next };
}

export function getAuthSession() {
  return session;
}
