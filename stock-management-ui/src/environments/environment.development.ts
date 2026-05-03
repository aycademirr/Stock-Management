export const environment = {
  production: false,
  /**
   * Boş: tarayıcı `http://localhost:4200/api/...` çağırır; `ng serve` proxy bunu
   * `http://localhost:5080/api/...` adresine iletir (CORS/port karmaşası azalır).
   * Proxy kullanmadan doğrudan API: `apiUrl: 'http://localhost:5080'`
   */
  apiUrl: '',
  /** Google Cloud Console → OAuth 2.0 Web istemci kimliği (appsettings Auth:GoogleClientId ile aynı olmalı). */
  googleClientId: '',
};
