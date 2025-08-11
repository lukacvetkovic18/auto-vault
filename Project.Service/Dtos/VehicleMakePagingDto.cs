using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Threading.Tasks;

namespace Project.Service.Dtos
{
    public class VehicleMakePagingDto : IValidatableObject
    {
        [Range(1, int.MaxValue, ErrorMessage = "PageNumber must be at least 1.")]
        public int PageNumber { get; set; } = 1;

        [Range(1, 50, ErrorMessage = "PageSize must be between 1 and 50.")]
        public int? PageSize { get; set; }

        public string? SortBy { get; set; }

        public string? SortOrder { get; set; } = "asc";

        public string? FilterByName { get; set; }

        public string? FilterByCountry { get; set; }
        
        // Validate
        private static readonly string[] AllowedSortByColumns = ["Name", "Abrv", "Country"];
        private static readonly string[] AllowedSortOrders = ["asc", "desc"];

        public IEnumerable<ValidationResult> Validate(ValidationContext validationContext)
        {
            if (!string.IsNullOrWhiteSpace(SortBy))
            {
                bool isValidSortBy = AllowedSortByColumns
                    .Any(allowed => string.Equals(allowed, SortBy, StringComparison.OrdinalIgnoreCase));

                if (!isValidSortBy)
                {
                    yield return new ValidationResult(
                        $"SortBy must be one of the following values: {string.Join(", ", AllowedSortByColumns)}.",
                        [nameof(SortBy)]);
                }
            }

            if (!string.IsNullOrWhiteSpace(SortOrder))
            {
                bool isValidSortOrder = AllowedSortOrders
                    .Any(allowed => string.Equals(allowed, SortOrder, StringComparison.OrdinalIgnoreCase));

                if (!isValidSortOrder)
                {
                    yield return new ValidationResult(
                        $"SortOrder must be either 'asc' or 'desc'.",
                        [nameof(SortOrder)]);
                }
            }
        }
    }
}