using Microsoft.AspNetCore.Http.Features;
using Microsoft.EntityFrameworkCore;
using StockManagementAPI.Data;
using StockManagementAPI.Filters;
using StockManagementAPI.Repositories;
using StockManagementAPI.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<FormOptions>(options =>
{
    options.MultipartBodyLengthLimit = 6 * 1024 * 1024;
});

builder.Services.AddControllers(options =>
{
    options.Filters.Add<BusinessRuleExceptionFilter>();
});
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")
    ?? throw new InvalidOperationException("Connection string 'DefaultConnection' not found.");

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(connectionString));

builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();
builder.Services.AddScoped<ICategoryService, CategoryService>();
builder.Services.AddScoped<IProductService, ProductService>();
builder.Services.AddScoped<IProductLabelService, ProductLabelService>();
builder.Services.AddScoped<IStockMovementService, StockMovementService>();
builder.Services.AddScoped<IDashboardService, DashboardService>();
builder.Services.AddScoped<IReportArchiveService, ReportArchiveService>();
builder.Services.AddScoped<IWarehouseService, WarehouseService>();
builder.Services.AddScoped<ISupplierService, SupplierService>();
builder.Services.AddSingleton<IAuthService, AuthService>();

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

var spaIndexPath = Path.Combine(app.Environment.WebRootPath ?? Path.Combine(app.Environment.ContentRootPath, "wwwroot"), "index.html");
var hasAngularSpa = File.Exists(spaIndexPath);

if (app.Environment.IsDevelopment())
{
    app.UseDeveloperExceptionPage();
}

if (app.Environment.IsDevelopment())
{
    using (var scope = app.Services.CreateScope())
    {
        var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        db.Database.Migrate();
    }

    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors();
app.UseAuthorization();

// SPA ve yüklenen görseller (wwwroot) — istekleri /api dışına; böylece uçların yanlışlıkla istatik zincire düşmesi engellenir.
app.UseWhen(
    static ctx => !ctx.Request.Path.StartsWithSegments("/api", StringComparison.OrdinalIgnoreCase),
    branch =>
    {
        if (hasAngularSpa)
            branch.UseDefaultFiles();
        branch.UseStaticFiles();
    });

app.MapControllers();

if (hasAngularSpa)
{
    // Angular client route'ları (ör. /admin) doğrudan tarayıcıdan açılınca index.html dönsün.
    app.MapFallbackToFile("index.html");
}
else if (app.Environment.IsDevelopment())
{
    // SPA yokken kök adres için Swagger.
    app.MapGet("/", () => Results.Redirect("/swagger"));
}

app.Run();
