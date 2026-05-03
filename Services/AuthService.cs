using System.Collections.Concurrent;
using System.Linq;
using System.Text.Json;
using System.Text.Json.Serialization;
using StockManagementAPI.DTOs;
using StockManagementAPI.Exceptions;

namespace StockManagementAPI.Services;

/// <summary>
/// Demo kullanıcıları; API yeniden başlasa da <c>Data/demo-auth-users.json</c> üzerinden kalıcıdır.
/// </summary>
public sealed class AuthService : IAuthService
{
    private static readonly ConcurrentDictionary<string, DemoUser> Users = new(StringComparer.OrdinalIgnoreCase);

    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        WriteIndented = true,
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull,
    };

    private readonly string _storePath;
    private readonly object _storeLock = new();
    private bool _hydrated;

    public AuthService(IHostEnvironment env)
    {
        _storePath = Path.Combine(env.ContentRootPath, "Data", "demo-auth-users.json");
        EnsureHydrated();
    }

    public void Register(string userName, string email, string password)
    {
        EnsureHydrated();
        var name = userName.Trim();
        var mail = email.Trim();
        if (name.Length < 3)
            throw new BusinessRuleException("Kullanıcı adı en az 3 karakter olmalıdır.");
        if (mail.Length < 5 || !mail.Contains('@', StringComparison.Ordinal))
            throw new BusinessRuleException("Geçerli bir e-posta giriniz.");
        if (password.Length < 6)
            throw new BusinessRuleException("Şifre en az 6 karakter olmalıdır.");

        lock (_storeLock)
        {
            if (Users.ContainsKey(name))
                throw new BusinessRuleException("Bu kullanıcı adı zaten kayıtlı.");

            if (Users.Values.Any(u => u.Email.Equals(mail, StringComparison.OrdinalIgnoreCase)))
                throw new BusinessRuleException("Bu e-posta adresi zaten kayıtlı.");

            Users[name] = new DemoUser(name, mail, password);
            PersistUnlocked();
        }
    }

    public DemoUser? TryLogin(string userName, string password)
    {
        EnsureHydrated();
        var name = userName.Trim();
        if (!Users.TryGetValue(name, out var user))
            return null;
        return user.PasswordPlain == password ? user : null;
    }

    public void ChangePassword(string userName, string currentPassword, string newPassword)
    {
        EnsureHydrated();
        var name = userName.Trim();
        if (name.Length < 3)
            throw new BusinessRuleException("Kullanıcı adı geçersiz.");
        if (newPassword.Length < 6)
            throw new BusinessRuleException("Yeni şifre en az 6 karakter olmalıdır.");

        lock (_storeLock)
        {
            if (!Users.TryGetValue(name, out var user))
                throw new BusinessRuleException("Kullanıcı bulunamadı.");
            if (user.PasswordPlain != currentPassword)
                throw new BusinessRuleException("Mevcut şifre hatalı.");

            Users[name] = new DemoUser(user.UserName, user.Email, newPassword);
            PersistUnlocked();
        }
    }

    private void EnsureHydrated()
    {
        if (_hydrated)
            return;
        lock (_storeLock)
        {
            if (_hydrated)
                return;
            var dir = Path.GetDirectoryName(_storePath);
            if (!string.IsNullOrEmpty(dir))
                Directory.CreateDirectory(dir);

            if (File.Exists(_storePath))
            {
                try
                {
                    var json = File.ReadAllText(_storePath);
                    var list = JsonSerializer.Deserialize<List<StoredDemoUser>>(json, JsonOptions);
                    Users.Clear();
                    if (list is { Count: > 0 })
                    {
                        foreach (var s in list)
                        {
                            if (string.IsNullOrWhiteSpace(s.UserName))
                                continue;
                            var n = s.UserName.Trim();
                            Users[n] = new DemoUser(n, (s.Email ?? string.Empty).Trim(), s.PasswordPlain ?? string.Empty);
                        }
                    }

                    if (!Users.ContainsKey("admin"))
                        Users["admin"] = new DemoUser("admin", "admin@yerel.local", "admin");

                    PersistUnlocked();
                }
                catch
                {
                    SeedDefaultAdminAndPersist();
                }
            }
            else
            {
                SeedDefaultAdminAndPersist();
            }

            _hydrated = true;
        }
    }

    private void SeedDefaultAdminAndPersist()
    {
        Users.Clear();
        Users["admin"] = new DemoUser("admin", "admin@yerel.local", "admin");
        PersistUnlocked();
    }

    private void PersistUnlocked()
    {
        var list = Users.Values
            .Select(u => new StoredDemoUser
            {
                UserName = u.UserName,
                Email = u.Email,
                PasswordPlain = u.PasswordPlain,
            })
            .OrderBy(s => s.UserName, StringComparer.OrdinalIgnoreCase)
            .ToList();
        var json = JsonSerializer.Serialize(list, JsonOptions);
        File.WriteAllText(_storePath, json);
    }

    private sealed class StoredDemoUser
    {
        public string UserName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string PasswordPlain { get; set; } = string.Empty;
    }
}
