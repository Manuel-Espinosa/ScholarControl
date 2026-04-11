using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Data;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Controllers.Api;

[ApiController]
[Route("api/students")]
[Authorize(Roles = "Admin")]
public class StudentsApiController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public StudentsApiController(ApplicationDbContext context) => _context = context;

    [HttpGet]
    public async Task<IActionResult> Index()
        => Ok(await _context.students.ToListAsync());

    [HttpGet("{id}")]
    public async Task<IActionResult> Details(int id)
    {
        var student = await _context.students
            .Include(s => s.grades).ThenInclude(g => g.course)
            .FirstOrDefaultAsync(s => s.id == id);
        return student is null ? NotFound() : Ok(student);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] student student)
    {
        _context.students.Add(student);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(Details), new { id = student.id }, student);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] student student)
    {
        if (id != student.id) return BadRequest();
        _context.Update(student);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(int id)
    {
        var student = await _context.students.FindAsync(id);
        if (student is null) return NotFound();
        _context.students.Remove(student);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
