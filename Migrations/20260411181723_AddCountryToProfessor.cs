using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ScholarControlSystem.Migrations
{
    /// <inheritdoc />
    public partial class AddCountryToProfessor : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "country",
                table: "professors",
                type: "TEXT",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "country",
                table: "professors");
        }
    }
}
