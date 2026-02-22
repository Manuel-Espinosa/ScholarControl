using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Data;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Controllers;

[Authorize(Roles = "Admin,Professor")]
public class CoursesController : Controller
{
    private readonly ApplicationDbContext _context;
    private readonly UserManager<IdentityUser> _userManager;

    public CoursesController(ApplicationDbContext context, UserManager<IdentityUser> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Index()
    {
        var courses = await _context.courses.Include(c => c.professor).ToListAsync();
        return View(courses);
    }

    [Authorize(Roles = "Professor")]
    public async Task<IActionResult> MisCursos()
    {
        var user = await _userManager.GetUserAsync(User);
        var professor = await _context.professors.FirstOrDefaultAsync(p => p.email == user!.Email);
        if (professor is null)
        {
            ViewBag.Mensaje = "No tienes un perfil de profesor asignado.";
            return View("MisCursos", new List<course>());
        }
        var courses = await _context.courses
            .Include(c => c.professor)
            .Where(c => c.professor_id == professor.id)
            .ToListAsync();
        return View("MisCursos", courses);
    }

    public async Task<IActionResult> Details(int? id)
    {
        if (id is null) return NotFound();
        var course = await _context.courses
            .Include(c => c.professor)
            .Include(c => c.grades).ThenInclude(g => g.student)
            .FirstOrDefaultAsync(c => c.id == id);
        if (course is null) return NotFound();

        if (User.IsInRole("Professor") && !await IsProfessorCourse(course.id))
            return Forbid();

        return View(course);
    }

    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create()
    {
        ViewBag.Professors = new SelectList(await _context.professors.ToListAsync(), "id", "first_name");
        return View();
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Create([Bind("name,description,professor_id")] course course)
    {
        ModelState.Remove(nameof(course.professor));
        if (ModelState.IsValid)
        {
            _context.Add(course);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        ViewBag.Professors = new SelectList(await _context.professors.ToListAsync(), "id", "first_name", course.professor_id);
        return View(course);
    }

    public async Task<IActionResult> Edit(int? id)
    {
        if (id is null) return NotFound();
        var course = await _context.courses.FindAsync(id);
        if (course is null) return NotFound();

        if (User.IsInRole("Professor") && !await IsProfessorCourse(course.id))
            return Forbid();

        ViewBag.Professors = new SelectList(await _context.professors.ToListAsync(), "id", "first_name", course.professor_id);
        return View(course);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id, [Bind("id,name,description,professor_id")] course course)
    {
        if (id != course.id) return NotFound();

        if (User.IsInRole("Professor") && !await IsProfessorCourse(course.id))
            return Forbid();

        ModelState.Remove(nameof(course.professor));
        if (ModelState.IsValid)
        {
            _context.Update(course);
            await _context.SaveChangesAsync();
            return User.IsInRole("Admin")
                ? RedirectToAction(nameof(Index))
                : RedirectToAction(nameof(MisCursos));
        }
        ViewBag.Professors = new SelectList(await _context.professors.ToListAsync(), "id", "first_name", course.professor_id);
        return View(course);
    }

    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Delete(int? id)
    {
        if (id is null) return NotFound();
        var course = await _context.courses.Include(c => c.professor).FirstOrDefaultAsync(c => c.id == id);
        if (course is null) return NotFound();
        return View(course);
    }

    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> DeleteConfirmed(int id)
    {
        var course = await _context.courses.FindAsync(id);
        if (course is not null)
        {
            _context.courses.Remove(course);
            await _context.SaveChangesAsync();
        }
        return RedirectToAction(nameof(Index));
    }

    private async Task<bool> IsProfessorCourse(int courseId)
    {
        var user = await _userManager.GetUserAsync(User);
        var professor = await _context.professors.FirstOrDefaultAsync(p => p.email == user!.Email);
        if (professor is null) return false;
        return await _context.courses.AnyAsync(c => c.id == courseId && c.professor_id == professor.id);
    }
}
