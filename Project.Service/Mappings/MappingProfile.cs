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
            CreateMap<VehicleMake, VehicleMake>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.Models, opt => opt.Ignore());

            CreateMap<VehicleModel, VehicleModel>()
                .ForMember(dest => dest.Id, opt => opt.Ignore())
                .ForMember(dest => dest.Make, opt => opt.Ignore());

            CreateMap<VehicleMakeRequestDto, VehicleMake>();
            CreateMap<VehicleModelRequestDto, VehicleModel>();
            CreateMap<RegisterDto, User>();
            
            CreateMap<VehicleMake, VehicleMakeResponseDto>();
            CreateMap<VehicleModel, VehicleModelResponseDto>();
            CreateMap<User, UserResponseDto>();
        }
    }
}