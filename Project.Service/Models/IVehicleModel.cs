using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Project.Service.Models
{
    public interface IVehicleModel
    {
        int Id { get; }
        int MakeId { get; }
        string Name { get; }
        string Abrv { get; }
        int ProductionStartYear { get; }
        VehicleMake Make { get; }
    }
}