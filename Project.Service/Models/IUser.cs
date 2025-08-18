using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Project.Service.Models
{
    public interface IUser
    {
        int Id { get; }
        string FullName { get; }
        string Email { get; }
        string PasswordHash { get; }
    }
}