namespace WebApp.DTO.ImageDTO
{
    public class ImageCreateDTO
    {
        public string AltText { get; set; } = null!;

        public IFormFile File { get; set; } = null!;
    }
}
