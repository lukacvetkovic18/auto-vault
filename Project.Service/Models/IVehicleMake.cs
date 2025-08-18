using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Project.Service.Models
{
    public interface IVehicleMake
    {
        int Id { get; }
        string Name { get; }
        string Abrv { get; }
        string Country { get; }
        ICollection<VehicleModel> Models { get; }
    }
}