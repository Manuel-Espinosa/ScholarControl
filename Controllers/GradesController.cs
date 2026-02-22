using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Data;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Controllers;

[Authorize]
public class GradesController : Controller
{
    private readonly ApplicationDbContext _context;
    private readonly UserManager<IdentityUser> _userManager;

    public GradesController(ApplicationDbContext context, UserManager<IdentityUser> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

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
            if (professor is null)
                return View(new List<grade>());
            query = query.Where(g => g.course.professor_id == professor.id);
        }

        return View(await query.ToListAsync());
    }

    [Authorize(Roles = "Student")]
    public async Task<IActionResult> MisCalificaciones()
    {
        var user = await _userManager.GetUserAsync(User);
        var student = await _context.students.FirstOrDefaultAsync(s => s.email == user!.Email);
        if (student is null)
        {
            ViewBag.Mensaje = "No tienes un perfil de estudiante asignado.";
            return View(new List<grade>());
        }

        var grades = await _context.grades
            .Include(g => g.course).ThenInclude(c => c.professor)
            .Where(g => g.student_id == student.id)
            .ToListAsync();

        return View(grades);
    }

    public async Task<IActionResult> Details(int? id)
    {
        if (id is null) return NotFound();
        var grade = await _context.grades
            .Include(g => g.student)
            .Include(g => g.course).ThenInclude(c => c.professor)
            .FirstOrDefaultAsync(g => g.id == id);
        if (grade is null) return NotFound();

        if (User.IsInRole("Student"))
        {
            var user = await _userManager.GetUserAsync(User);
            var student = await _context.students.FirstOrDefaultAsync(s => s.email == user!.Email);
            if (student is null || grade.student_id != student.id)
                return Forbid();
        }

        if (User.IsInRole("Professor"))
        {
            var user = await _userManager.GetUserAsync(User);
            var professor = await _context.professors.FirstOrDefaultAsync(p => p.email == user!.Email);
            if (professor is null || grade.course.professor_id != professor.id)
                return Forbid();
        }

        return View(grade);
    }

    [Authorize(Roles = "Admin,Professor")]
    public async Task<IActionResult> Create()
    {
        await PopulateDropdowns();
        return View();
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    [Authorize(Roles = "Admin,Professor")]
    public async Task<IActionResult> Create([Bind("student_id,course_id,grade1")] grade grade)
    {
        if (User.IsInRole("Professor") && !await IsProfessorCourse(grade.course_id))
            return Forbid();

        ModelState.Remove(nameof(grade.course));
        ModelState.Remove(nameof(grade.student));
        if (ModelState.IsValid)
        {
            _context.Add(grade);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        await PopulateDropdowns(grade.student_id, grade.course_id);
        return View(grade);
    }

    [Authorize(Roles = "Admin,Professor")]
    public async Task<IActionResult> Edit(int? id)
    {
        if (id is null) return NotFound();
        var grade = await _context.grades.FindAsync(id);
        if (grade is null) return NotFound();

        if (User.IsInRole("Professor") && !await IsProfessorCourse(grade.course_id))
            return Forbid();

        await PopulateDropdowns(grade.student_id, grade.course_id);
        return View(grade);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    [Authorize(Roles = "Admin,Professor")]
    public async Task<IActionResult> Edit(int id, [Bind("id,student_id,course_id,grade1")] grade grade)
    {
        if (id != grade.id) return NotFound();

        if (User.IsInRole("Professor") && !await IsProfessorCourse(grade.course_id))
            return Forbid();

        ModelState.Remove(nameof(grade.course));
        ModelState.Remove(nameof(grade.student));
        if (ModelState.IsValid)
        {
            _context.Update(grade);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        await PopulateDropdowns(grade.student_id, grade.course_id);
        return View(grade);
    }

    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int? id)
    {
        if (id is null) return NotFound();
        var grade = await _context.grades
            .Include(g => g.student)
            .Include(g => g.course)
            .FirstOrDefaultAsync(g => g.id == id);
        if (grade is null) return NotFound();
        return View(grade);
    }

    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteConfirmed(int id)
    {
        var grade = await _context.grades.FindAsync(id);
        if (grade is not null)
        {
            _context.grades.Remove(grade);
            await _context.SaveChangesAsync();
        }
        return RedirectToAction(nameof(Index));
    }

    private async Task PopulateDropdowns(int? studentId = null, int? courseId = null)
    {
        ViewBag.Students = new SelectList(await _context.students.ToListAsync(), "id", "first_name", studentId);
        ViewBag.Courses = new SelectList(await _context.courses.Include(c => c.professor).ToListAsync(), "id", "name", courseId);
    }

    private async Task<bool> IsProfessorCourse(int courseId)
    {
        var user = await _userManager.GetUserAsync(User);
        var professor = await _context.professors.FirstOrDefaultAsync(p => p.email == user!.Email);
        if (professor is null) return false;
        return await _context.courses.AnyAsync(c => c.id == courseId && c.professor_id == professor.id);
    }
}
