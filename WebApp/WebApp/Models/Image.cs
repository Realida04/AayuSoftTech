


using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace WebApp.Models;

[PrimaryKey(nameof(ImagesId), nameof(PageId))]
public class Image
{
    public int ImagesId { get; set; }

    public string ImageUrl { get; set; } = null!;

    public string AltText { get; set; } = null!;

    public DateOnly UploadedAt { get; set; }

    public int PageId { get; set; }

    public Page Page { get; set; }


}
