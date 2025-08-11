using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Project.Service.Dtos;
using System.Text;
using Project.Service.Services;
using Microsoft.AspNetCore.Authorization;
using AutoMapper;

namespace Project.MVC.Controllers
{
    [ApiController]
    [Route("api/users")]
    public class UserController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IConfiguration _config;
        private readonly IMapper _mapper;

        public UserController(IUserService userService, IConfiguration config, IMapper mapper)
        {
            _userService = userService;
            _config = config;
            _mapper = mapper;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto login)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _userService.ValidateCredentialsAsync(login.Email, login.Password);
            if (user == null)
                return Unauthorized("Invalid username or password.");
                
            var token = GenerateJwtToken(user.Email);
            var userDto = _mapper.Map<UserResponseDto>(user);

            return Ok(new { token, userDto });
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto registerDto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var user = await _userService.CreateUserAsync(registerDto);
            var token = GenerateJwtToken(user.Email);
            var userDto = _mapper.Map<UserResponseDto>(user);

            return Ok(new { token, userDto });
        }

        private string GenerateJwtToken(string email)
        {
            var jwtSettings = _config.GetSection("Jwt");
            var claims = new[]
            {
                new Claim(JwtRegisteredClaimNames.Email, email),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
            };
            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings["Key"]!));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var token = new JwtSecurityToken(
                issuer: jwtSettings["Issuer"],
                audience: jwtSettings["Audience"],
                claims: claims,
                expires: DateTime.Now.AddHours(2),
                signingCredentials: creds
            );
            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        [Authorize]
        [HttpGet("me")]
        public async Task<ActionResult<UserResponseDto>> GetCurrentUser()
        {
            var emailClaim = User.Claims.FirstOrDefault(c => c.Type == ClaimTypes.Email);
            if (emailClaim == null) return Unauthorized();

            var email = emailClaim.Value;

            var user = await _userService.GetUserByEmailAsync(email);
            if (user == null) return NotFound("User not found");

            var userDto = _mapper.Map<UserResponseDto>(user);

            return Ok(userDto);
        }
    }
}