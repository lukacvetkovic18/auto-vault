using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Project.Service.Dtos;
using Project.Service.Models;
using Project.Service.Services;

namespace Project.MVC.Controllers
{
    [ApiController]
    [Route("api/makes")]
    public class VehicleMakeController : ControllerBase
    {
        private readonly IVehicleService _vehicleService;
        private readonly IMapper _mapper;

        public VehicleMakeController(IVehicleService vehicleService, IMapper mapper)
        {
            _vehicleService = vehicleService;
            _mapper = mapper;
        }
        
        [HttpGet]
        public async Task<ActionResult<PagingResponseDto<VehicleMakeResponseDto>>> GetAllMakes([FromQuery] VehicleMakePagingDto pagingParams)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
        
            var pagedResult = await _vehicleService.GetAllMakesAsync(pagingParams);
            var mappedItems = _mapper.Map<IEnumerable<VehicleMakeResponseDto>>(pagedResult.Items);
            var res = new PagingResponseDto<VehicleMakeResponseDto>
            {
                Items = mappedItems,
                PageNumber = pagedResult.PageNumber,
                PageSize = pagedResult.PageSize,
                TotalPages = pagedResult.TotalPages
            };

            return Ok(res); // 200
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<VehicleMakeResponseDto>> GetMakeById(int id)
        {
            var make = await _vehicleService.GetMakeByIdAsync(id);
            if (make == null) return NotFound(); // 404

            var makeDto = _mapper.Map<VehicleMakeResponseDto>(make);
            return Ok(makeDto); // 200
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<VehicleMakeResponseDto>> CreateMake([FromBody] VehicleMakeRequestDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var makeModel = _mapper.Map<VehicleMake>(dto);
            var createdMake = await _vehicleService.CreateMakeAsync(makeModel);
            var createdDto = _mapper.Map<VehicleMakeResponseDto>(createdMake);

            return CreatedAtAction(nameof(GetMakeById), new { id = createdDto.Id }, createdDto); // 201
        }

        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateMake(int id, [FromBody] VehicleMakeRequestDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);
            
            var makeModel = _mapper.Map<VehicleMake>(dto);
            var success = await _vehicleService.UpdateMakeAsync(id, makeModel);

            if (!success) return NotFound(); // 404
            return NoContent(); // 204
        }

        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteMake(int id)
        {
            var success = await _vehicleService.DeleteMakeAsync(id);
            if (!success) return NotFound(); // 404

            return NoContent(); // 204
        }
    }
}