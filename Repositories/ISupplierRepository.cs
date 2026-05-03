using StockManagementAPI.Entities;

namespace StockManagementAPI.Repositories;

public interface ISupplierRepository
{
    Task<IReadOnlyList<Supplier>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<Supplier?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<Supplier?> GetByIdForUpdateAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(Supplier entity, CancellationToken cancellationToken = default);
    void Update(Supplier entity);
    void Remove(Supplier entity);
    Task<int> CountProductsAsync(int supplierId, CancellationToken cancellationToken = default);
}
