namespace WebApp.DTO.PageDTO
{
    public class pageReadDTO
    {
        public int PageId { get; set; }
        public string Title { get; set; } = null!;

        public string Description { get; set; } = null!;

        public DateOnly? CreatedAt { get; set; }
    }
}
