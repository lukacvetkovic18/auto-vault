using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using Project.Service.Data;
using Project.Service.Dtos;
using Project.Service.Models;

namespace Project.Service.Services
{
    public class UserService : IUserService
    {
        private readonly AppDbContext _context;
        private readonly IPasswordHasher<User> _passwordHasher;
        private readonly ILogger<UserService> _logger;
        private readonly IMapper _mapper;

        public UserService(AppDbContext context, ILogger<UserService> logger, IMapper mapper)
        {
            _context = context;
            _logger = logger;
            _mapper = mapper;
            _passwordHasher = new PasswordHasher<User>();
        }

        public async Task<IUser?> GetUserByEmailAsync(string email)
        {
            try
            {
                return await _context.Users
                    .AsNoTracking()
                    .FirstOrDefaultAsync(u => u.Email == email);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to get user by email: {Email}", email);
                throw new ApplicationException($"Failed to get user by email {email}.", ex);
            }
        }

        public async Task<IUser> CreateUserAsync(RegisterDto dto)
        {
            try
            {
                var existingUser = await _context.Users
                    .AsNoTracking()
                    .FirstOrDefaultAsync(u => u.Email.ToLower() == dto.Email.ToLower());

                if (existingUser != null)
                {
                    throw new InvalidOperationException("A user with this email already exists.");
                }

                var user = _mapper.Map<User>(dto);

                user.PasswordHash = _passwordHasher.HashPassword(user, dto.Password);

                await _context.Users.AddAsync(user);
                await _context.SaveChangesAsync();

                return user;
            }
            catch (DbUpdateException ex)
            {
                _logger.LogError(ex, "Database error while creating user with email: {Email}", dto.Email);
                throw new ApplicationException("Database error while creating user.", ex);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Unexpected error while creating user with email: {Email}", dto.Email);
                throw new ApplicationException("Unexpected error while creating user.", ex);
            }
        }

        public async Task<IUser?> ValidateCredentialsAsync(string email, string password)
        {
            try
            {
                var user = await _context.Users.FirstOrDefaultAsync(u => u.Email == email);
                if (user != null)
                {
                    var result = _passwordHasher.VerifyHashedPassword(user, user.PasswordHash, password);
                    return result == PasswordVerificationResult.Success ? user : null;
                }
                return null;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to validate credentials for email: {Email}", email);
                throw new ApplicationException($"Failed to validate credentials for email {email}.", ex);
            }
        }
    }
}