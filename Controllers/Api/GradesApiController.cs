using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Data;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Controllers.Api;

[ApiController]
[Route("api/grades")]
[Authorize]
public class GradesApiController : ControllerBase
{
    private readonly ApplicationDbContext _context;
    private readonly UserManager<IdentityUser> _userManager;

    public GradesApiController(ApplicationDbContext context, UserManager<IdentityUser> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    [HttpGet]
    [Authorize(Roles = "Admin,Professor")]
    public async Task<IActionResult> Index()
    {
        IQueryable<grade> query = _context.grades
            .Include(g => g.student)
            .Include(g => g.course).ThenInclude(c => c.professor);

        if (User.IsInRole("Professor"))
        {
            var user = await _userManager.GetUserAsync(User);
            var professor = await _context.professors.FirstOrDefaultAsync(p => p.email == user!.Email);
            if (professor is null) return Ok(Array.Empty<grade>());
            query = query.Where(g => g.course.professor_id == professor.id);
        }

        return Ok(await query.ToListAsync());
    }

    [HttpGet("mis-calificaciones")]
    [Authorize(Roles = "Student")]
    public async Task<IActionResult> MisCalificaciones()
    {
        var user = await _userManager.GetUserAsync(User);
        var student = await _context.students.FirstOrDefaultAsync(s => s.email == user!.Email);
        if (student is null) return NotFound(new { message = "No tienes un perfil de estudiante asignado." });

        var grades = await _context.grades
            .Include(g => g.course).ThenInclude(c => c.professor)
            .Where(g => g.student_id == student.id)
            .ToListAsync();
        return Ok(grades);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> Details(int id)
    {
        var grade = await _context.grades
            .Include(g => g.student)
            .Include(g => g.course).ThenInclude(c => c.professor)
            .FirstOrDefaultAsync(g => g.id == id);
        if (grade is null) return NotFound();

        if (User.IsInRole("Student"))
        {
            var user = await _userManager.GetUserAsync(User);
            var student = await _context.students.FirstOrDefaultAsync(s => s.email == user!.Email);
            if (student is null || grade.student_id != student.id) return Forbid();
        }

        if (User.IsInRole("Professor"))
        {
            var user = await _userManager.GetUserAsync(User);
            var professor = await _context.professors.FirstOrDefaultAsync(p => p.email == user!.Email);
            if (professor is null || grade.course.professor_id != professor.id) return Forbid();
        }

        return Ok(grade);
    }

    [HttpPost]
    [Authorize(Roles = "Admin,Professor")]
    public async Task<IActionResult> Create([FromBody] grade grade)
    {
        if (User.IsInRole("Professor") && !await IsProfessorCourse(grade.course_id))
            return Forbid();

        _context.grades.Add(grade);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(Details), new { id = grade.id }, grade);
    }

    [HttpPut("{id}")]
    [Authorize(Roles = "Admin,Professor")]
    public async Task<IActionResult> Update(int id, [FromBody] grade grade)
    {
        if (id != grade.id) return BadRequest();
        if (User.IsInRole("Professor") && !await IsProfessorCourse(grade.course_id))
            return Forbid();

        _context.Update(grade);
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int id)
    {
        var grade = await _context.grades.FindAsync(id);
        if (grade is null) return NotFound();
        _context.grades.Remove(grade);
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
