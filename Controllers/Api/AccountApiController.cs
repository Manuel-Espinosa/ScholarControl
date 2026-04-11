using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using ScholarControlSystem.Data;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Controllers.Api;

[ApiController]
[Route("api/account")]
public class AccountApiController : ControllerBase
{
    private readonly UserManager<IdentityUser> _userManager;
    private readonly SignInManager<IdentityUser> _signInManager;
    private readonly ApplicationDbContext _context;

    public AccountApiController(
        UserManager<IdentityUser> userManager,
        SignInManager<IdentityUser> signInManager,
        ApplicationDbContext context)
    {
        _userManager = userManager;
        _signInManager = signInManager;
        _context = context;
    }

    [HttpGet("info")]
    public async Task<IActionResult> Info()
    {
        if (!User.Identity?.IsAuthenticated ?? true)
            return Ok(new { isAuthenticated = false, email = (string?)null, roles = Array.Empty<string>() });

        var user = await _userManager.GetUserAsync(User);
        var roles = user is not null ? await _userManager.GetRolesAsync(user) : [];
        return Ok(new { isAuthenticated = true, email = User.Identity!.Name, roles });
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginViewModel model)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var result = await _signInManager.PasswordSignInAsync(model.Email, model.Password, model.RememberMe, false);
        if (!result.Succeeded)
            return Unauthorized(new { message = "Credenciales incorrectas." });

        var user = await _userManager.FindByEmailAsync(model.Email);
        var roles = user is not null ? await _userManager.GetRolesAsync(user) : [];
        return Ok(new { isAuthenticated = true, email = model.Email, roles });
    }

    [HttpPost("logout")]
    [Authorize]
    public async Task<IActionResult> Logout()
    {
        await _signInManager.SignOutAsync();
        return Ok();
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterViewModel model)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        if (model.Role != "Professor" && model.Role != "Student")
            return BadRequest(new { message = "Rol inválido." });

        var user = new IdentityUser { UserName = model.Email, Email = model.Email, EmailConfirmed = true };
        var result = await _userManager.CreateAsync(user, model.Password);

        if (!result.Succeeded)
            return BadRequest(new { message = string.Join(", ", result.Errors.Select(e => e.Description)) });

        await _userManager.AddToRoleAsync(user, model.Role);

        if (model.Role == "Professor")
            _context.professors.Add(new professor { first_name = model.FirstName, last_name = model.LastName, email = model.Email, phone = model.Phone, country = model.Country });
        else
            _context.students.Add(new student { first_name = model.FirstName, last_name = model.LastName, email = model.Email, phone = model.Phone, country = model.Country });

        await _context.SaveChangesAsync();
        await _signInManager.SignInAsync(user, isPersistent: false);

        var roles = await _userManager.GetRolesAsync(user);
        return Ok(new { isAuthenticated = true, email = model.Email, roles });
    }
}
