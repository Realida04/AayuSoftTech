using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.EntityFrameworkCore;

namespace WebApp.Models;

public partial class Page
{
    [Key]
    [Column("PageId")]
    public int PageId { get; set; }

    [StringLength(266)]
    [Unicode(false)]
    public string Title { get; set; } = null!;

    [Unicode(false)]
    public string Description { get; set; } = null!;

    public DateTime? CreatedAt { get; set; }

    [InverseProperty("Page")]
    public virtual ICollection<Image> Images { get; set; } = new List<Image>();
}
