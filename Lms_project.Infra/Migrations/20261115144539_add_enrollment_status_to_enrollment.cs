using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Lms_project.Infra.Migrations
{
    /// <inheritdoc />
    public partial class add_enrollment_status_to_enrollment : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "EnrollmentStatus",
                table: "Enrollments",
                type: "text",
                nullable: false,
                defaultValue: "");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EnrollmentStatus",
                table: "Enrollments");
        }
    }
}
