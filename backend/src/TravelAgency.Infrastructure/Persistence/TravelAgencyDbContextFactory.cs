using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace TravelAgency.Infrastructure.Persistence;

public sealed class TravelAgencyDbContextFactory : IDesignTimeDbContextFactory<TravelAgencyDbContext>
{
    public TravelAgencyDbContext CreateDbContext(string[] args)
    {
        var connectionString = Environment.GetEnvironmentVariable("ConnectionStrings__TravelAgency")
            ?? "Host=localhost;Port=5432;Database=travel_agency_dev";

        var options = new DbContextOptionsBuilder<TravelAgencyDbContext>()
            .UseNpgsql(connectionString, postgres => postgres.MigrationsAssembly(typeof(TravelAgencyDbContext).Assembly.FullName))
            .Options;

        return new TravelAgencyDbContext(options);
    }
}
