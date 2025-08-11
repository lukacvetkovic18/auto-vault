using System.ComponentModel.DataAnnotations;
using System;
using Project.Service.Models;

namespace Project.Service.Dtos
{
    public class VehicleModelRequestDto
    {
        [Required]
        public int MakeId { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;

        [Required]
        [StringLength(5, MinimumLength = 3,
            ErrorMessage = "Abrv must be between 3 and 5 characters.")]
        [RegularExpression(@"^[A-Z0-9]{3,5}$",
            ErrorMessage = "Abrv must be in all capital letters.")]
        public string Abrv { get; set; } = string.Empty;

        [Range(1900, 2025, ErrorMessage = "Production start year must be between 1900 and 2025.")]
        public int ProductionStartYear { get; set; }
    }
}