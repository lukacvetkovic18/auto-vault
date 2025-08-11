using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Project.Service.Dtos;
using Project.Service.Models;
using Project.Service.Services;

namespace Project.MVC.Controllers
{
    [ApiController]
    [Route("api/models")]
    public class VehicleModelController : ControllerBase
    {
        private readonly IVehicleService _vehicleService;
        private readonly IMapper _mapper;

        public VehicleModelController(IVehicleService vehicleService, IMapper mapper)
        {
            _vehicleService = vehicleService;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<PagingResponseDto<VehicleModelResponseDto>>> GetAllModels([FromQuery] VehicleModelPagingDto pagingParams)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var pagedResult = await _vehicleService.GetAllModelsAsync(pagingParams);
            var mappedItems = _mapper.Map<IEnumerable<VehicleModelResponseDto>>(pagedResult.Items);
            var res = new PagingResponseDto<VehicleModelResponseDto>
            {
                Items = mappedItems,
                PageNumber = pagedResult.PageNumber,
                PageSize = pagedResult.PageSize,
                TotalPages = pagedResult.TotalPages
            };

            return Ok(res); // 200
        }

        [HttpGet("{id:int}")]
        public async Task<ActionResult<VehicleModelResponseDto>> GetModelById(int id)
        {
            var model = await _vehicleService.GetModelByIdAsync(id);
            if (model == null) return NotFound(); // 404

            var modelDto = _mapper.Map<VehicleModelResponseDto>(model);
            return Ok(modelDto); // 200
        }

        [Authorize]
        [HttpPost]
        public async Task<ActionResult<VehicleModelResponseDto>> CreateModel([FromBody] VehicleModelRequestDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var modelEntity = _mapper.Map<VehicleModel>(dto);
            var createdModel = await _vehicleService.CreateModelAsync(modelEntity);
            var createdDto = _mapper.Map<VehicleModelResponseDto>(createdModel);

            return CreatedAtAction(nameof(GetModelById), new { id = createdDto.Id }, createdDto); // 201
        }

        [Authorize]
        [HttpPut("{id:int}")]
        public async Task<IActionResult> UpdateModel(int id, [FromBody] VehicleModelRequestDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var modelEntity = _mapper.Map<VehicleModel>(dto);
            var success = await _vehicleService.UpdateModelAsync(id, modelEntity);

            if (!success) return NotFound(); // 404

            return NoContent(); // 204
        }
        
        [Authorize]
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteModel(int id)
        {
            var success = await _vehicleService.DeleteModelAsync(id);
            if (!success) return NotFound(); // 404

            return NoContent(); // 204
        }
    }
}