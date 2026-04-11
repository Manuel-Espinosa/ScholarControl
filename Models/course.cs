using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;

namespace ScholarControlSystem.Models;

public partial class course
{
    public int id { get; set; }

    public string name { get; set; } = null!;

    public string? description { get; set; }

    public int professor_id { get; set; }

    public virtual ICollection<grade> grades { get; set; } = new List<grade>();

    [ValidateNever]
    public virtual professor professor { get; set; } = null!;
}
