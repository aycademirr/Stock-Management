using StockManagementAPI.DTOs;
using StockManagementAPI.Entities;
using StockManagementAPI.Exceptions;
using StockManagementAPI.Repositories;

namespace StockManagementAPI.Services;

public class SupplierService : ISupplierService
{
    private readonly IUnitOfWork _unitOfWork;

    public SupplierService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<SupplierDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var list = await _unitOfWork.Suppliers.GetAllAsync(cancellationToken);
        return list.Select(s => new SupplierDto(s.Id, s.Name, s.Phone, s.Email)).ToList();
    }

    public async Task<SupplierDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var s = await _unitOfWork.Suppliers.GetByIdAsync(id, cancellationToken);
        return s is null ? null : new SupplierDto(s.Id, s.Name, s.Phone, s.Email);
    }

    public async Task<SupplierDto> CreateAsync(CreateSupplierDto dto, CancellationToken cancellationToken = default)
    {
        var entity = new Supplier
        {
            Name = dto.Name.Trim(),
            Phone = string.IsNullOrWhiteSpace(dto.Phone) ? null : dto.Phone.Trim(),
            Email = string.IsNullOrWhiteSpace(dto.Email) ? null : dto.Email.Trim(),
        };
        await _unitOfWork.Suppliers.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return new SupplierDto(entity.Id, entity.Name, entity.Phone, entity.Email);
    }

    public async Task<bool> UpdateAsync(int id, UpdateSupplierDto dto, CancellationToken cancellationToken = default)
    {
        var entity = await _unitOfWork.Suppliers.GetByIdForUpdateAsync(id, cancellationToken);
        if (entity is null)
            return false;
        entity.Name = dto.Name.Trim();
        entity.Phone = string.IsNullOrWhiteSpace(dto.Phone) ? null : dto.Phone.Trim();
        entity.Email = string.IsNullOrWhiteSpace(dto.Email) ? null : dto.Email.Trim();
        _unitOfWork.Suppliers.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _unitOfWork.Suppliers.GetByIdForUpdateAsync(id, cancellationToken);
        if (entity is null)
            return false;

        var n = await _unitOfWork.Suppliers.CountProductsAsync(id, cancellationToken);
        if (n > 0)
            throw new BusinessRuleException("Bu tedarikçiye bağlı ürünler varken silinemez.");

        _unitOfWork.Suppliers.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }
}
