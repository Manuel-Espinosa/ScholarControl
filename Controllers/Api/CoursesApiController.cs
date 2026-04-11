using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Data;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Controllers.Api;

[ApiController]
[Route("api/courses")]
[Authorize(Roles = "Admin,Professor")]
public class CoursesApiController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly UserManager<IdentityUser> _userManager;

    public CoursesApiController(ApplicationDbContext context, UserManager<IdentityUser> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    [HttpGet]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Index()
        => Ok(await _context.courses.Include(c => c.professor).ToListAsync());

    [HttpGet("mis-cursos")]
    [Authorize(Roles = "Professor")]
    public async Task<IActionResult> MisCursos()
    {
        var user = await _userManager.GetUserAsync(User);
        var professor = await _context.professors.FirstOrDefaultAsync(p => p.email == user!.Email);
        if (professor is null) return NotFound(new { message = "No tienes un perfil de profesor asignado." });

        var courses = await _context.courses
            .Include(c => c.professor)
            .Where(c => c.professor_id == professor.id)
            .ToListAsync();
        return Ok(courses);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Details(int id)
    {
        var course = await _context.courses
            .Include(c => c.professor)
            .Include(c => c.grades).ThenInclude(g => g.student)
            .FirstOrDefaultAsync(c => c.id == id);
        if (course is null) return NotFound();

        if (User.IsInRole("Professor") && !await IsProfessorCourse(id))
            return Forbid();

        return Ok(course);
    }

    [HttpPost]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([FromBody] course course)
    {
        _context.courses.Add(course);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(Details), new { id = course.id }, course);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(int id, [FromBody] course course)
    {
        if (id != course.id) return BadRequest();
        if (User.IsInRole("Professor") && !await IsProfessorCourse(id)) return Forbid();
        _context.Update(course);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var course = await _context.courses.FindAsync(id);
        if (course is null) return NotFound();
        _context.courses.Remove(course);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    private async Task<bool> IsProfessorCourse(int courseId)
    {
        var user = await _userManager.GetUserAsync(User);
        var professor = await _context.professors.FirstOrDefaultAsync(p => p.email == user!.Email);
        if (professor is null) return false;
        return await _context.courses.AnyAsync(c => c.id == courseId && c.professor_id == professor.id);
    }
}
