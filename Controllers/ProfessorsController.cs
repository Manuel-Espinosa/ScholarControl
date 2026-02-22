using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Data;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Controllers;

[Authorize(Roles = "Admin")]
public class ProfessorsController : Controller
{
    private readonly ApplicationDbContext _context;

    public ProfessorsController(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<IActionResult> Index()
    {
        return View(await _context.professors.ToListAsync());
    }

    public async Task<IActionResult> Details(int? id)
    {
        if (id is null) return NotFound();
        var professor = await _context.professors
            .Include(p => p.courses)
            .FirstOrDefaultAsync(p => p.id == id);
        if (professor is null) return NotFound();
        return View(professor);
    }

    public IActionResult Create() => View();

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create([Bind("first_name,last_name,email,phone")] professor professor)
    {
        if (ModelState.IsValid)
        {
            _context.Add(professor);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        return View(professor);
    }

    public async Task<IActionResult> Edit(int? id)
    {
        if (id is null) return NotFound();
        var professor = await _context.professors.FindAsync(id);
        if (professor is null) return NotFound();
        return View(professor);
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Edit(int id, [Bind("id,first_name,last_name,email,phone")] professor professor)
    {
        if (id != professor.id) return NotFound();
        if (ModelState.IsValid)
        {
            _context.Update(professor);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }
        return View(professor);
    }

    public async Task<IActionResult> Delete(int? id)
    {
        if (id is null) return NotFound();
        var professor = await _context.professors.FirstOrDefaultAsync(p => p.id == id);
        if (professor is null) return NotFound();
        return View(professor);
    }

    [HttpPost, ActionName("Delete")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> DeleteConfirmed(int id)
    {
        var professor = await _context.professors.FindAsync(id);
        if (professor is not null)
        {
            _context.professors.Remove(professor);
            await _context.SaveChangesAsync();
        }
        return RedirectToAction(nameof(Index));
    }
}
