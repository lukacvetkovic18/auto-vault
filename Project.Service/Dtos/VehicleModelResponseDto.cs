using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Project.Service.Models;

namespace Project.Service.Dtos
{
    public class VehicleModelResponseDto
    {
        public int Id { get; set; }
        public int MakeId { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Abrv { get; set; } = string.Empty;
        public int ProductionStartYear { get; set; }
        public VehicleMakeResponseDto Make { get; set; } = null!;
    }
}