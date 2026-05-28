using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApp.DTO.ImageDTO;
using WebApp.DTO.PageDTO;
using WebApp.Models;

[Route("api/[controller]")]
[ApiController]
public class PagesController : ControllerBase
{
    private readonly webAppContext _context;
    private readonly IMapper _mapper;

    public PagesController(webAppContext context, IMapper mapper)
    {
        _context = context;
        _mapper = mapper;
    }

    // GET: api/pages
    
    [HttpGet]
    public async Task<IActionResult> GetPages()
    {
        var pages = await _context.Pages.ToListAsync();

        var result = _mapper.Map<List<pageReadDTO>>(pages);

        return Ok(result);
    }

   
    // GET: api/pages/{id}
    
    [HttpGet("{id}")]
    public async Task<IActionResult> GetPage(int id)
    {
        var page = await _context.Pages.FindAsync(id);

        if (page == null)
            return NotFound();

        var result = _mapper.Map<pageReadDTO>(page);

        return Ok(result);
    }

    
    // POST: api/pages
    
   [HttpPost]
public async Task<IActionResult> CreatePage(PageCreateDTO dto)
{
    var page = new Page
    {
        Title = dto.Title,
        Description = dto.Description
    };

    _context.Pages.Add(page);
    await _context.SaveChangesAsync();

    return Ok(page);
}

    // PUT: api/pages/{id}
   
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdatePage(int id, PageUpdateDTO dto)
    {
        var page = await _context.Pages.FindAsync(id);

        if (page == null)
            return NotFound();

        _mapper.Map(dto, page);

        await _context.SaveChangesAsync();

        var result = _mapper.Map<pageReadDTO>(page);

        return Ok(result);
    }

    // =========================
    // DELETE: api/pages/{id}
    // =========================
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeletePage(int id)
    {
        var page = await _context.Pages.FindAsync(id);

        if (page == null)
            return NotFound();

        _context.Pages.Remove(page);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Deleted successfully" });
    }
}