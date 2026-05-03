using System.ComponentModel.DataAnnotations;

namespace StockManagementAPI.DTOs;

public record CategoryDto(int Id, string Name);

public class CreateCategoryDto
{
    [Required]
    [MaxLength(200)]
    public string Name { get; set; } = string.Empty;
}

public class UpdateCategoryDto
{
    [Required]
    [MaxLength(200)]
    public string Name { get; set; } = string.Empty;
}
