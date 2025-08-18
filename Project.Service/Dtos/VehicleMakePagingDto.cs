using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace Project.Service.Dtos
{
    public class VehicleMakePagingDto : PagingDtoBase
    {
        public string? FilterByCountry { get; set; }

        protected override string[] AllowedSortByColumns { get; } = ["Name", "Abrv", "Country"];
    }
}