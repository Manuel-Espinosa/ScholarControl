using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using ScholarControlSystem.Models;

namespace ScholarControlSystem.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(IServiceProvider services)
    {
        var roleManager = services.GetRequiredService<RoleManager<IdentityRole>>();
        var userManager = services.GetRequiredService<UserManager<IdentityUser>>();
        var context = services.GetRequiredService<ApplicationDbContext>();

        string[] roles = ["Admin", "Professor", "Student"];

        foreach (var role in roles)
        {
            if (!await roleManager.RoleExistsAsync(role))
                await roleManager.CreateAsync(new IdentityRole(role));
        }

        const string adminEmail = "admin@scholar.com";
        const string adminPassword = "Admin123!";

        if (await userManager.FindByEmailAsync(adminEmail) is null)
        {
            var admin = new IdentityUser { UserName = adminEmail, Email = adminEmail, EmailConfirmed = true };
            var result = await userManager.CreateAsync(admin, adminPassword);
            if (result.Succeeded)
                await userManager.AddToRoleAsync(admin, "Admin");
        }

        const string profEmail = "joseperez@scholar.com";
        const string profPassword = "Prof123!";

        if (!await context.professors.AnyAsync(p => p.email == profEmail))
        {
            context.professors.Add(new professor
            {
                first_name = "Jose",
                last_name = "Pérez",
                email = profEmail,
                phone = null
            });
            await context.SaveChangesAsync();
        }

        if (await userManager.FindByEmailAsync(profEmail) is null)
        {
            var profUser = new IdentityUser { UserName = profEmail, Email = profEmail, EmailConfirmed = true };
            var result = await userManager.CreateAsync(profUser, profPassword);
            if (result.Succeeded)
                await userManager.AddToRoleAsync(profUser, "Professor");
        }

        if (!await context.courses.AnyAsync())
        {
            var prof = await context.professors.FirstAsync(p => p.email == profEmail);

            context.courses.AddRange(
                new course { name = "Introducción a la Programación", description = "Fundamentos de lógica y programación", professor_id = prof.id },
                new course { name = "Programación Orientada a Objetos", description = "Principios de POO", professor_id = prof.id },
                new course { name = "Estructuras de Datos", description = "Estructuras de Datos", professor_id = prof.id },
                new course { name = "Algoritmos y Complejidad", description = "Algoritmos y Complejidad", professor_id = prof.id },
                new course { name = "Desarrollo Web", description = "Desarrollo Web", professor_id = prof.id },
                new course { name = "Bases de Datos", description = "Bases de Datos", professor_id = prof.id }
            );
            await context.SaveChangesAsync();
        }
    }
}
