using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Project.Service.Dtos;
using Project.Service.Models;

namespace Project.Service.Services
{
    public interface IUserService
    {
        Task<User?> GetUserByEmailAsync(string email);
        Task<User> CreateUserAsync(RegisterDto dto);
        Task<User?> ValidateCredentialsAsync(string email, string password);
    }
}