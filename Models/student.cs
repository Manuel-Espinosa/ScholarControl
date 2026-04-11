using System;
using System.Collections.Generic;

namespace ScholarControlSystem.Models;

public partial class student
{
    public int id { get; set; }

    public string first_name { get; set; } = null!;

    public string last_name { get; set; } = null!;

    public string email { get; set; } = null!;

    public string? phone { get; set; }

    public string? country { get; set; }

    public virtual ICollection<grade> grades { get; set; } = new List<grade>();
}
