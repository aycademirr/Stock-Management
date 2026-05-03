using StockManagementAPI.DTOs;
using StockManagementAPI.Entities;
using StockManagementAPI.Exceptions;
using StockManagementAPI.Repositories;

namespace StockManagementAPI.Services;

public class CategoryService : ICategoryService
{
    private readonly IUnitOfWork _unitOfWork;

    public CategoryService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<CategoryDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var list = await _unitOfWork.Categories.GetAllAsync(cancellationToken);
        return list.Select(c => new CategoryDto(c.Id, c.Name)).ToList();
    }

    public async Task<CategoryDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var c = await _unitOfWork.Categories.GetByIdAsync(id, cancellationToken);
        return c is null ? null : new CategoryDto(c.Id, c.Name);
    }

    public async Task<CategoryDto> CreateAsync(CreateCategoryDto dto, CancellationToken cancellationToken = default)
    {
        var entity = new Category { Name = dto.Name.Trim() };
        await _unitOfWork.Categories.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return new CategoryDto(entity.Id, entity.Name);
    }

    public async Task<bool> UpdateAsync(int id, UpdateCategoryDto dto, CancellationToken cancellationToken = default)
    {
        var entity = await _unitOfWork.Categories.GetByIdAsync(id, cancellationToken);
        if (entity is null)
            return false;

        entity.Name = dto.Name.Trim();
        _unitOfWork.Categories.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _unitOfWork.Categories.GetByIdAsync(id, cancellationToken);
        if (entity is null)
            return false;

        var hasProducts = await _unitOfWork.Products.AnyByCategoryIdAsync(id, cancellationToken);
        if (hasProducts)
            throw new BusinessRuleException("Bu kategoriye bağlı ürünler var; önce ürünleri taşıyın veya silin.");

        _unitOfWork.Categories.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }
}
