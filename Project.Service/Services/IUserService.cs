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
        Task<IUser?> GetUserByEmailAsync(string email);
        Task<IUser> CreateUserAsync(RegisterDto dto);
        Task<IUser?> ValidateCredentialsAsync(string email, string password);
    }
}