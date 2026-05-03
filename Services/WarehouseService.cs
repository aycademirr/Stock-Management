using StockManagementAPI.DTOs;
using StockManagementAPI.Entities;
using StockManagementAPI.Exceptions;
using StockManagementAPI.Repositories;

namespace StockManagementAPI.Services;

public class WarehouseService : IWarehouseService
{
    private readonly IUnitOfWork _unitOfWork;

    public WarehouseService(IUnitOfWork unitOfWork)
    {
        _unitOfWork = unitOfWork;
    }

    public async Task<IReadOnlyList<WarehouseDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var list = await _unitOfWork.Warehouses.GetAllAsync(cancellationToken);
        return list.Select(w => new WarehouseDto(w.Id, w.Name, w.Code)).ToList();
    }

    public async Task<WarehouseDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var w = await _unitOfWork.Warehouses.GetByIdAsync(id, cancellationToken);
        return w is null ? null : new WarehouseDto(w.Id, w.Name, w.Code);
    }

    public async Task<WarehouseDto> CreateAsync(CreateWarehouseDto dto, CancellationToken cancellationToken = default)
    {
        var entity = new Warehouse
        {
            Name = dto.Name.Trim(),
            Code = string.IsNullOrWhiteSpace(dto.Code) ? null : dto.Code.Trim(),
        };
        await _unitOfWork.Warehouses.AddAsync(entity, cancellationToken);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return new WarehouseDto(entity.Id, entity.Name, entity.Code);
    }

    public async Task<bool> UpdateAsync(int id, UpdateWarehouseDto dto, CancellationToken cancellationToken = default)
    {
        var entity = await _unitOfWork.Warehouses.GetByIdForUpdateAsync(id, cancellationToken);
        if (entity is null)
            return false;
        entity.Name = dto.Name.Trim();
        entity.Code = string.IsNullOrWhiteSpace(dto.Code) ? null : dto.Code.Trim();
        _unitOfWork.Warehouses.Update(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken cancellationToken = default)
    {
        var entity = await _unitOfWork.Warehouses.GetByIdForUpdateAsync(id, cancellationToken);
        if (entity is null)
            return false;

        var total = await _unitOfWork.Warehouses.GetTotalStockInWarehouseAsync(id, cancellationToken);
        if (total > 0)
            throw new BusinessRuleException("Depoda stok varken depo silinemez.");

        var hasMovements = await _unitOfWork.StockMovements.AnyByWarehouseIdAsync(id, cancellationToken);
        if (hasMovements)
            throw new BusinessRuleException("Bu depoya ait stok hareketleri varken depo silinemez.");

        _unitOfWork.Warehouses.Remove(entity);
        await _unitOfWork.SaveChangesAsync(cancellationToken);
        return true;
    }
}
