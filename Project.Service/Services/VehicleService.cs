using System;
using System.Collections.Generic;
using System.Linq;
using System.Linq.Dynamic.Core;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Project.Service.Data;
using Project.Service.Dtos;
using Project.Service.Models;

namespace Project.Service.Services
{
    public class VehicleService : IVehicleService
    {
        private readonly AppDbContext _context;
        private readonly ILogger<VehicleService> _logger;

        public VehicleService(AppDbContext context, ILogger<VehicleService> logger)
        {
            _context = context;
            _logger = logger;
        }

        // VehicleMake operations

        public async Task<IPagingResponseDto<IVehicleMake>> GetAllMakesAsync(VehicleMakePagingDto? pagingParameters = null)
        {
            try
            {
                IQueryable<VehicleMake> query = _context.VehicleMakes.AsNoTracking();

                if (pagingParameters != null)
                {
                    if (!string.IsNullOrWhiteSpace(pagingParameters.FilterByName))
                    {
                        var nameFilter = pagingParameters.FilterByName.Trim().ToLower();
                        query = query.Where(m =>
                            m.Name.ToLower().Contains(nameFilter) ||
                            m.Abrv.ToLower().Contains(nameFilter));
                    }

                    if (!string.IsNullOrWhiteSpace(pagingParameters.FilterByCountry))
                    {
                        var nameFilter = pagingParameters.FilterByCountry.Trim().ToLower();
                        query = query.Where(m => m.Country.ToLower().Contains(nameFilter));
                    }

                    var sortBy = !string.IsNullOrWhiteSpace(pagingParameters.SortBy)
                                    ? pagingParameters.SortBy
                                    : nameof(VehicleMake.Name);

                    var sortOrder = pagingParameters.SortOrder?.ToLower() == "desc" ? "desc" : "asc";

                    query = query.OrderBy($"{sortBy} {sortOrder}");

                    var totalCount = await query.CountAsync();

                    List<VehicleMake> items;

                    if (!pagingParameters.PageSize.HasValue)
                    {
                        items = await query.ToListAsync();

                        return new PagingResponseDto<IVehicleMake>
                        {
                            Items = items,
                            PageNumber = 1,
                            PageSize = items.Count,
                            TotalPages = 1
                        };
                    }

                    var pageNumber = pagingParameters.PageNumber < 1 ? 1 : pagingParameters.PageNumber;
                    var pageSize = (!pagingParameters.PageSize.HasValue || pagingParameters.PageSize.Value < 1) ? 10 : pagingParameters.PageSize.Value;
                    var totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);

                    items = await query.Skip((pageNumber - 1) * pageSize).Take(pageSize).ToListAsync();

                    return new PagingResponseDto<IVehicleMake>
                    {
                        Items = items,
                        PageNumber = pageNumber,
                        PageSize = pageSize,
                        TotalPages = totalPages
                    };
                }
                else
                {
                    var items = await query.OrderBy(m => m.Name).ToListAsync();

                    return new PagingResponseDto<IVehicleMake>
                    {
                        Items = items,
                        PageNumber = 1,
                        PageSize = items.Count,
                        TotalPages = 1
                    };
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to get vehicle makes.");
                throw new ApplicationException("Failed to get vehicle makes.", ex);
            }
        }

        public async Task<IVehicleMake?> GetMakeByIdAsync(int id)
        {
            try
            {
                return await _context.VehicleMakes
                    // .Include(m => m.Models)
                    .AsNoTracking()
                    .FirstOrDefaultAsync(m => m.Id == id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to get vehicle make by id.");
                throw new ApplicationException("Failed to get vehicle make by id.", ex);
            }
        }

        public async Task<IVehicleMake> CreateMakeAsync(VehicleMake make)
        {
            try
            {
                await _context.VehicleMakes.AddAsync(make);
                await _context.SaveChangesAsync();
                return make;
            }
            catch (DbUpdateException ex)
            {
                _logger.LogError(ex, "Database error while creating VehicleMake.");
                throw new ApplicationException("Database error while creating VehicleMake.", ex);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error while creating VehicleMake.");
                throw new ApplicationException("Unexpected error while creating VehicleMake.", ex);
            }
        }

        public async Task<bool> UpdateMakeAsync(int id, VehicleMake make)
        {
            try
            {
                var existingMake = await _context.VehicleMakes.FirstOrDefaultAsync(x => x.Id == id);

                if (existingMake == null)
                {
                    return false;
                }

                existingMake.Name = make.Name;
                existingMake.Abrv = make.Abrv;
                existingMake.Country = make.Country;

                _context.VehicleMakes.Update(existingMake);
                await _context.SaveChangesAsync();
                return true;
            }
            catch (DbUpdateException ex)
            {
                _logger.LogError(ex, "Database update error while updating VehicleMake.");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error while updating VehicleMake.");
                return false;
            }
        }

        public async Task<bool> DeleteMakeAsync(int id)
        {
            try
            {
                var existingMake = await _context.VehicleMakes.FirstOrDefaultAsync(x => x.Id == id);

                if (existingMake == null)
                {
                    return false;
                }

                _context.VehicleMakes.Remove(existingMake);
                await _context.SaveChangesAsync();
                return true;
            }
            catch (DbUpdateException ex)
            {
                _logger.LogError(ex, "Database update error while deleting VehicleMake.");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error while deleting VehicleMake.");
                return false;
            }
        }

        // VehicleModel operations

        public async Task<IPagingResponseDto<IVehicleModel>> GetAllModelsAsync(VehicleModelPagingDto? pagingParameters = null)
        {
            try
            {
                IQueryable<VehicleModel> query = _context.VehicleModels
                    .Include(m => m.Make)
                    .AsNoTracking();
                
                if (pagingParameters != null)
                {
                    if (pagingParameters.MakeIds != null && pagingParameters.MakeIds.Count != 0)
                    {
                        query = query.Where(m => pagingParameters.MakeIds.Contains(m.MakeId));
                    }
                    
                    if (!string.IsNullOrWhiteSpace(pagingParameters.FilterByName))
                    {
                        var nameFilter = pagingParameters.FilterByName.Trim().ToLower();
                        query = query.Where(m =>
                            m.Name.ToLower().Contains(nameFilter) ||
                            m.Abrv.ToLower().Contains(nameFilter));
                    }
                    
                    if (pagingParameters.FilterByFirstYear.HasValue && pagingParameters.FilterByLastYear.HasValue)
                    {
                        query = query.Where(m =>
                            m.ProductionStartYear >= pagingParameters.FilterByFirstYear.Value &&
                            m.ProductionStartYear <= pagingParameters.FilterByLastYear.Value);
                    }
                    else if (pagingParameters.FilterByFirstYear.HasValue)
                    {
                        query = query.Where(m => m.ProductionStartYear >= pagingParameters.FilterByFirstYear.Value);
                    }
                    else if (pagingParameters.FilterByLastYear.HasValue)
                    {
                        query = query.Where(m => m.ProductionStartYear <= pagingParameters.FilterByLastYear.Value);
                    }

                    var sortBy = !string.IsNullOrWhiteSpace(pagingParameters.SortBy)
                        ? pagingParameters.SortBy
                        : nameof(VehicleModel.Name);

                    var sortOrder = pagingParameters.SortOrder?.ToLower() == "desc" ? "desc" : "asc";

                    query = query.OrderBy($"{sortBy} {sortOrder}");

                    var totalCount = await query.CountAsync();

                    var pageNumber = pagingParameters.PageNumber < 1 ? 1 : pagingParameters.PageNumber;
                    var pageSize = (!pagingParameters.PageSize.HasValue || pagingParameters.PageSize.Value < 1) ? 10 : pagingParameters.PageSize.Value;

                    var items = await query
                        .Skip((pageNumber - 1) * pageSize)
                        .Take(pageSize)
                        .ToListAsync();

                    int totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);

                    return new PagingResponseDto<IVehicleModel>
                    {
                        Items = items,
                        PageNumber = pageNumber,
                        PageSize = pageSize,
                        TotalPages = totalPages
                    };
                }
                else
                {
                    var items = await query.OrderBy(m => m.Name).ToListAsync();

                    return new PagingResponseDto<IVehicleModel>
                    {
                        Items = items,
                        PageNumber = 1,
                        PageSize = items.Count,
                        TotalPages = 1
                    };
                }
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to get vehicle models.");
                throw new ApplicationException("Failed to get vehicle models.", ex);
            }
        }

        public async Task<IVehicleModel?> GetModelByIdAsync(int id)
        {
            try
            {
                return await _context.VehicleModels
                    .Include(m => m.Make)
                    .AsNoTracking()
                    .FirstOrDefaultAsync(m => m.Id == id);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to get vehicle model by id.");
                throw new ApplicationException("Failed to get vehicle model by id.", ex);
            }
        }

        public async Task<IVehicleModel> CreateModelAsync(VehicleModel model)
        {
            try
            {
                bool makeExists = await _context.VehicleMakes.AnyAsync(m => m.Id == model.MakeId);
                if (!makeExists)
                {
                    throw new ArgumentException($"VehicleMake with Id {model.MakeId} does not exist.");
                }

                if (model.Make != null)
                {
                    _context.Entry(model.Make).State = EntityState.Unchanged;
                }

                await _context.VehicleModels.AddAsync(model);
                await _context.SaveChangesAsync();
                return model;
            }
            catch (DbUpdateException ex)
            {
                _logger.LogError(ex, "Database error while creating VehicleModel.");
                throw new ApplicationException("Database error while creating VehicleModel.", ex);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error while creating VehicleModel.");
                throw new ApplicationException("Unexpected error while creating VehicleModel.", ex);
            }
        }

        public async Task<bool> UpdateModelAsync(int id, VehicleModel model)
        {
            try
            {
                var existingModel = await _context.VehicleModels.FirstOrDefaultAsync(m => m.Id == id);
                if (existingModel == null) return false;

                bool makeExists = await _context.VehicleMakes.AnyAsync(m => m.Id == model.MakeId);
                if (!makeExists)
                {
                    throw new ArgumentException($"VehicleMake with Id {model.MakeId} does not exist.");
                }

                existingModel.MakeId = model.MakeId;
                existingModel.Name = model.Name;
                existingModel.Abrv = model.Abrv;
                existingModel.ProductionStartYear = model.ProductionStartYear;

                if (model.Make != null)
                {
                    _context.Entry(model.Make).State = EntityState.Unchanged;
                    existingModel.Make = model.Make;
                }

                _context.VehicleModels.Update(existingModel);
                await _context.SaveChangesAsync();
                return true;
            }
            catch (DbUpdateException ex)
            {
                _logger.LogError(ex, "Database update error while updating VehicleModel.");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error while updating VehicleModel.");
                return false;
            }
        }

        public async Task<bool> DeleteModelAsync(int id)
        {
            try
            {
                var existingModel = await _context.VehicleModels.FirstOrDefaultAsync(m => m.Id == id);
                if (existingModel == null) return false;

                _context.VehicleModels.Remove(existingModel);
                await _context.SaveChangesAsync();
                return true;
            }
            catch (DbUpdateException ex)
            {
                _logger.LogError(ex, "Database update error while deleting VehicleModel.");
                return false;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error while deleting VehicleModel.");
                return false;
            }
        }
    }
}