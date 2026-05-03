namespace StockManagementAPI.DTOs;

/// <summary>Demo bellek kullanıcısı; üretimde kullanmayın.</summary>
public sealed record DemoUser(string UserName, string Email, string PasswordPlain);

public record LoginRequestDto(string UserName, string Password);

public record LoginResponseDto(bool Success, string? DisplayName, string? Email, string? Message);

public record RegisterRequestDto(string UserName, string Email, string Password, string ConfirmPassword);

public record ForgotPasswordRequestDto(string Email);

public record GoogleSignInRequestDto(string IdToken);

public record ChangePasswordRequestDto(string UserName, string CurrentPassword, string NewPassword);
