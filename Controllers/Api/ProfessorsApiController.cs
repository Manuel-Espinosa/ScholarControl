using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Data;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Controllers.Api;

[ApiController]
[Route("api/professors")]
[Authorize(Roles = "Admin")]
public class ProfessorsApiController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public ProfessorsApiController(ApplicationDbContext context) => _context = context;

    [HttpGet]
    public async Task<IActionResult> Index()
        => Ok(await _context.professors.ToListAsync());

    [HttpGet("{id}")]
    public async Task<IActionResult> Details(int id)
    {
        var professor = await _context.professors
            .Include(p => p.courses)
            .FirstOrDefaultAsync(p => p.id == id);
        return professor is null ? NotFound() : Ok(professor);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] professor professor)
    {
        _context.professors.Add(professor);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(Details), new { id = professor.id }, professor);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] professor professor)
    {
        if (id != professor.id) return BadRequest();
        _context.Update(professor);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var professor = await _context.professors.FindAsync(id);
        if (professor is null) return NotFound();
        _context.professors.Remove(professor);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
