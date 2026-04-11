using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ScholarControlSystem.Migrations
{
    /// <inheritdoc />
    public partial class AddCountryToStudent : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "country",
                table: "students",
                type: "TEXT",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "country",
                table: "students");
        }
    }
}
