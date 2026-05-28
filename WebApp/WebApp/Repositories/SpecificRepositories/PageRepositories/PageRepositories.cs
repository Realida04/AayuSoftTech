
using Microsoft.EntityFrameworkCore;
using WebApp.Models;

namespace WebApp.Repositories.SpecificRepositories.PageRepositories
{
    public class PageRepositories : IPageRepositories
    {
        private readonly webAppContext _context;
       
        public PageRepositories(webAppContext context)
        {
            _context = context;
        }

        public async Task<int> CountAsync<T>() where T : class
        {
            return await _context.Set<T>().CountAsync();
        }
    }
}
