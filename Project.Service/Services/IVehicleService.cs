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
        Task<IPagingResponseDto<IVehicleMake>> GetAllMakesAsync(VehicleMakePagingDto? pagingParameters = null);
        Task<IVehicleMake?> GetMakeByIdAsync(int id);
        Task<IVehicleMake> CreateMakeAsync(VehicleMake make);
        Task<bool> UpdateMakeAsync(int id, VehicleMake make);
        Task<bool> DeleteMakeAsync(int id);
        
        Task<IPagingResponseDto<IVehicleModel>> GetAllModelsAsync(VehicleModelPagingDto? pagingParameters = null);
        Task<IVehicleModel?> GetModelByIdAsync(int id);
        Task<IVehicleModel> CreateModelAsync(VehicleModel model);
        Task<bool> UpdateModelAsync(int id, VehicleModel model);
        Task<bool> DeleteModelAsync(int id);
    }
}