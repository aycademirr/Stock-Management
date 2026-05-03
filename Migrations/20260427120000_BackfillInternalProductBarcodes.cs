using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace StockManagementAPI.Migrations
{
    /// <inheritdoc />
    public partial class BackfillInternalProductBarcodes : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(
                """
                UPDATE [Product]
                SET [Barcode] = CONCAT('2', RIGHT(REPLICATE('0', 7) + CAST([Id] AS NVARCHAR(20)), 7))
                WHERE [Barcode] IS NULL OR LTRIM(RTRIM([Barcode])) = N'';
                """);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
        }
    }
}
