namespace WebApp.DTO.ImageDTO
{
    public class ImageUpdateDTO
    {
        public string AltText { get; set; } = null!;

        public IFormFile? File { get; set; }
    }
}
