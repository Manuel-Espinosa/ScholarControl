using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;

namespace ScholarControlSystem.Models;

public partial class grade
{
    public int id { get; set; }

    public int student_id { get; set; }

    public int course_id { get; set; }

    public double grade1 { get; set; }

    public string? date_assigned { get; set; }

    [ValidateNever]
    public virtual course course { get; set; } = null!;

    [ValidateNever]
    public virtual student student { get; set; } = null!;
}
