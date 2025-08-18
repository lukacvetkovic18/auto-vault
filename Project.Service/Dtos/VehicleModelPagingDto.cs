using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace Project.Service.Dtos
{
    public class VehicleModelPagingDto : PagingDtoBase
    {
        [Range(1900, 2025, ErrorMessage = "FilterByFirstYear must be between 1900 and 2025.")]
        public int? FilterByFirstYear { get; set; }

        [Range(1900, 2025, ErrorMessage = "FilterByLastYear must be between 1900 and 2025.")]
        public int? FilterByLastYear { get; set; }

        public ICollection<int> MakeIds { get; set; } = new List<int>();

        protected override string[] AllowedSortByColumns { get; } = ["Name", "Abrv", "ProductionStartYear"];

        public override IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            foreach (var result in base.Validate(validationContext))
            {
                yield return result;
            }

            if (FilterByFirstYear.HasValue && FilterByLastYear.HasValue)
            {
                if (FilterByFirstYear > FilterByLastYear)
                {
                    yield return new ValidationResult(
                        $"FilterByFirstYear cannot be greater than FilterByLastYear.",
                        [nameof(FilterByFirstYear), nameof(FilterByLastYear)]);
                }
            }
        }
    }
}