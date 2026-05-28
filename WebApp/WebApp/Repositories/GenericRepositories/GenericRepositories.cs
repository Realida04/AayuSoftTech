using Microsoft.EntityFrameworkCore;
using System.Linq.Expressions;
using WebApp.Models;
using WebApp.Repositories.GenericRepositories;

using System;
namespace WebApp.Repositories.GenericRepositories;


    public class GenericRepositories: IGenericRepositories
    {

        private readonly webAppContext _context;
    public GenericRepositories(webAppContext context)
    {
        _context = context;
    }
    public async Task<List<T>> SelectAll<T>() where T : class
        {
            return await _context.Set<T>().ToListAsync();
        }
        public async Task<List<T>> SelectAll<T>(Expression<Func<T, bool>> deleted) where T : class
        {
            return await _context.Set<T>().Where(deleted).ToListAsync();
        }
        public async Task<List<T>> SelectAllIncluding<T>(
            Expression<Func<T, bool>> filter,
            params Expression<Func<T, object>>[] includes
        ) where T : class
        {
            IQueryable<T> query = _context.Set<T>().Where(filter);
            foreach (var include in includes)
            {
                query = query.Include(include);
            }
            return await query.ToListAsync();
        }
        public async Task<T?> SelectbyId<T>(int id) where T : class
        {
            return await _context.Set<T>().FindAsync(id);
        }
        //public Task InsertAsync(T entity, CancellationToken cancellationToken = default(CancellationToken))
        //{
        //    return _context.AddAsync(entity, cancellationToken);
        public async Task UpdatebyId<T>(int id, T instance) where T : class
        {
            _context.Set<T>().Update(instance);
            await _context.SaveChangesAsync();
        }
        public async Task Create<T>(T instance) where T : class
        {
            _context.Set<T>().Add(instance);
            await _context.SaveChangesAsync();
        }
        public async Task<List<T>> SelectAllInclude<T, K>(Expression<Func<T, bool>> deleted, Expression<Func<T, K>> include)
            where T : class
        {
            return await _context.Set<T>().Where(deleted).Include(include).ToListAsync();
        }
        public async Task DeleteById<T>(int id) where T : class
        {
            var entity = await _context.Set<T>().FindAsync(id);
            if (entity != null)
            {
                _context.Set<T>().Remove(entity);
                await _context.SaveChangesAsync();
            }
        }
        public async Task<bool> AnyAsync<T>(Expression<Func<T, bool>> predicate) where T : class
        {
            return await _context.Set<T>().AnyAsync(predicate);
        }
        public object Query<T>()
        {
            throw new NotImplementedException();
        }
    }

