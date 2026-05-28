using WebApp.Models;

namespace WebApp.Repositories.SpecificRepositories.ImageRepositories
{
    public interface IImageRepositories
    {
        Task<List<Image>> GetImage(int? pageid);
    }
}
