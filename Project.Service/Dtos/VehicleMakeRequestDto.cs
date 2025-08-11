using System.ComponentModel.DataAnnotations;
using System.Text.RegularExpressions;

namespace Project.Service.Dtos
{
    public class VehicleMakeRequestDto
    {
        [Required]
        public string Name { get; set; } = string.Empty;
        
        [Required]
        [StringLength(3, MinimumLength = 2,
            ErrorMessage = "Abrv must be between 2 and 3 characters.")]
        [RegularExpression(@"^[A-Z]{2,3}$",
            ErrorMessage = "Abrv must be in all capital letters.")]
        public string Abrv { get; set; } = string.Empty;

        [Required]
        public string Country { get; set; } = string.Empty;
    }
}