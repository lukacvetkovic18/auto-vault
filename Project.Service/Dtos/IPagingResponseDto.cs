using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Project.Service.Dtos
{
    public interface IPagingResponseDto<T>
    {
        IEnumerable<T> Items { get; }
        int PageNumber { get; }
        int PageSize { get; }
        int TotalPages { get; }
    }
}