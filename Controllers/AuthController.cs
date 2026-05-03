using Google.Apis.Auth;
using Microsoft.AspNetCore.Mvc;
using StockManagementAPI.DTOs;
using StockManagementAPI.Services;

namespace StockManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly IConfiguration _configuration;
    private readonly ILogger<AuthController> _logger;

    public AuthController(
        IAuthService authService,
        IConfiguration configuration,
        ILogger<AuthController> logger)
    {
        _authService = authService;
        _configuration = configuration;
        _logger = logger;
    }

    [HttpPost("login")]
    public ActionResult<LoginResponseDto> Login([FromBody] LoginRequestDto dto)
    {
        var user = _authService.TryLogin(dto.UserName, dto.Password);
        if (user is null)
            return Unauthorized(new { message = "Kullanıcı adı veya şifre hatalı." });

        return Ok(new LoginResponseDto(true, user.UserName, user.Email, null));
    }

    [HttpPost("changepassword")]
    public ActionResult ChangePassword([FromBody] ChangePasswordRequestDto dto)
    {
        var userName = (dto.UserName ?? string.Empty).Trim();
        if (userName.Length < 3)
            return BadRequest(new { message = "Kullanıcı adı gerekli." });

        _authService.ChangePassword(userName, dto.CurrentPassword ?? string.Empty, dto.NewPassword ?? string.Empty);
        return Ok(new { message = "Şifreniz güncellendi." });
    }

    [HttpPost("register")]
    public ActionResult Register([FromBody] RegisterRequestDto dto)
    {
        if (!string.Equals(dto.Password, dto.ConfirmPassword, StringComparison.Ordinal))
            return BadRequest(new { message = "Şifreler eşleşmiyor." });

        _authService.Register(dto.UserName, dto.Email, dto.Password);
        return Ok(new { message = "Hesabınız oluşturuldu. Giriş yapabilirsiniz." });
    }

    [HttpPost("forgot-password")]
    public ActionResult ForgotPassword([FromBody] ForgotPasswordRequestDto dto)
    {
        var email = (dto.Email ?? string.Empty).Trim();
        if (email.Length < 5 || !email.Contains('@', StringComparison.Ordinal))
            return BadRequest(new { message = "Geçerli bir e-posta giriniz." });

        _logger.LogInformation("Şifre sıfırlama talebi alındı: {Email}", email);
        return Ok(new
        {
            message =
                "Talebiniz alındı. Bu demo ortamında e-posta gönderilmez; üretimde burada e-posta şablonu tetiklenir.",
        });
    }

    [HttpPost("google")]
    public async Task<ActionResult<LoginResponseDto>> GoogleSignIn([FromBody] GoogleSignInRequestDto dto)
    {
        var clientId = _configuration["Auth:GoogleClientId"];
        if (string.IsNullOrWhiteSpace(clientId))
        {
            return BadRequest(new
            {
                message =
                    "Google girişi için sunucuda Auth:GoogleClientId (OAuth Web istemci kimliği) tanımlanmalıdır.",
            });
        }

        if (string.IsNullOrWhiteSpace(dto.IdToken))
            return BadRequest(new { message = "Google jetonu eksik." });

        try
        {
            var settings = new GoogleJsonWebSignature.ValidationSettings
            {
                Audience = new[] { clientId },
            };
            var payload = await GoogleJsonWebSignature.ValidateAsync(dto.IdToken, settings);
            var display = payload.Name ?? payload.Email ?? "Google kullanıcısı";
            return Ok(new LoginResponseDto(true, display, payload.Email, null));
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Google kimlik jeti doğrulanamadı.");
            return Unauthorized(new { message = "Google oturumu doğrulanamadı." });
        }
    }
}
