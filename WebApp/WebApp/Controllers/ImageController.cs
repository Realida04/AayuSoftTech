using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApp.Models;

[Route("api/[controller]")]
[ApiController]
public class ImagesController : ControllerBase
{
    private readonly webAppContext _context;
    private readonly IWebHostEnvironment _env;

    public ImagesController(webAppContext context, IWebHostEnvironment env)
    {
        _context = context;
        _env = env;
    }

    [HttpPost("upload")]
    public async Task<IActionResult> UploadImage(IFormFile file, int pageId, string altText)
    {
        if (file == null || file.Length == 0)
            return BadRequest("No file uploaded");

        var uploadsFolder = Path.Combine(_env.WebRootPath, "uploads");

        if (!Directory.Exists(uploadsFolder))
            Directory.CreateDirectory(uploadsFolder);

        var fileName = Guid.NewGuid() + Path.GetExtension(file.FileName);
        var filePath = Path.Combine(uploadsFolder, fileName);

        using (var stream = new FileStream(filePath, FileMode.Create))
        {
            await file.CopyToAsync(stream);
        }

        var image = new Image
        {
            ImageUrl = "/uploads/" + fileName,
            AltText = altText,
            UploadedAt = DateOnly.FromDateTime(DateTime.Now),
            PageId = pageId
        };

        _context.Images.Add(image);
        await _context.SaveChangesAsync();

        return Ok(image);
    }


    // GET: api/images
    [HttpGet]
    public async Task<IActionResult> GetImages()
    {
        var images = await _context.Images.ToListAsync();
        return Ok(images);
    }

    // GET: api/images/5
    [HttpGet("{id}")]
    public async Task<IActionResult> GetImage(int id)
    {
        var image = await _context.Images
            .FirstOrDefaultAsync(i => i.ImagesId == id);

        if (image == null)
            return NotFound();

        return Ok(image);
    }

    // GET: api/images/page/1
    [HttpGet("page/{pageId}")]
    public async Task<IActionResult> GetImagesByPage(int pageId)
    {
        var images = await _context.Images
            .Where(i => i.PageId == pageId)
            .ToListAsync();

        return Ok(images);
    }

    // PUT: api/images/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateImage(int id, string altText)
    {
        var image = await _context.Images
            .FirstOrDefaultAsync(i => i.ImagesId == id);

        if (image == null)
            return NotFound();

        image.AltText = altText;

        await _context.SaveChangesAsync();

        return Ok(image);
    }

    // DELETE: api/images/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteImage(int id)
    {
        var image = await _context.Images
            .FirstOrDefaultAsync(i => i.ImagesId == id);

        if (image == null)
            return NotFound();

        // Delete physical file if it exists
        if (!string.IsNullOrEmpty(image.ImageUrl))
        {
            var relativePath = image.ImageUrl.TrimStart('/');

            var physicalPath = Path.Combine(
                _env.WebRootPath,
                relativePath.Replace("/", Path.DirectorySeparatorChar.ToString())
            );

            if (System.IO.File.Exists(physicalPath))
            {
                System.IO.File.Delete(physicalPath);
            }
        }

        _context.Images.Remove(image);
        await _context.SaveChangesAsync();

        return Ok("Image deleted successfully.");
    }
}