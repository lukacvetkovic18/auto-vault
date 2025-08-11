using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using Project.Service.Dtos;
using Project.Service.Models;

namespace Project.Service.Mappings
{
    public class MappingProfile: Profile
    {
        public MappingProfile()
        {
            CreateMap<VehicleMakeRequestDto, VehicleMake>();
            CreateMap<VehicleModelRequestDto, VehicleModel>();
            
            CreateMap<VehicleMake, VehicleMakeResponseDto>();
            CreateMap<VehicleModel, VehicleModelResponseDto>();
            CreateMap<User, UserResponseDto>();
        }
    }
}