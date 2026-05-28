namespace WebApp.DTO.ImageDTO
{
    public class ImageReadDTO
    {
        public int ImagesId { get; set; }

        public string ImageUrl { get; set; } = null!;

        public string AltText { get; set; } = null!;
    }
}
