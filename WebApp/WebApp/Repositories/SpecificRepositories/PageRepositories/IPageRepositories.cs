namespace WebApp.Repositories.SpecificRepositories.PageRepositories
{
    public interface IPageRepositories
    {
        Task<int> CountAsync<T>() where T : class;
    }
}
