using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Project.Service.Dtos;
using Project.Service.Models;

namespace Project.Service.Services
{
    public interface IVehicleService
    {
        Task<PagingResponseDto<VehicleMake>> GetAllMakesAsync(VehicleMakePagingDto? pagingParameters = null);
        Task<VehicleMake?> GetMakeByIdAsync(int id);
        Task<VehicleMake> CreateMakeAsync(VehicleMake make);
        Task<bool> UpdateMakeAsync(int id, VehicleMake make);
        Task<bool> DeleteMakeAsync(int id);
        
        Task<PagingResponseDto<VehicleModel>> GetAllModelsAsync(VehicleModelPagingDto? pagingParameters = null);
        Task<VehicleModel?> GetModelByIdAsync(int id);
        Task<VehicleModel> CreateModelAsync(VehicleModel model);
        Task<bool> UpdateModelAsync(int id, VehicleModel model);
        Task<bool> DeleteModelAsync(int id);
    }
}