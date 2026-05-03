using StockManagementAPI.DTOs;

namespace StockManagementAPI.Services;

/// <summary>
/// Demo hesaplar; kullanıcılar <c>Data/demo-auth-users.json</c> dosyasında kalıcıdır (API yeniden başlasa da).
/// Üretimde gerçek kullanıcı deposu ve şifre hash kullanın.
/// </summary>
public interface IAuthService
{
    void Register(string userName, string email, string password);

    /// <summary>Başarılıysa kullanıcı bilgisini, aksi halde null döner.</summary>
    DemoUser? TryLogin(string userName, string password);

    void ChangePassword(string userName, string currentPassword, string newPassword);
}
