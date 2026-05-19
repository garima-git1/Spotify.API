using Microsoft.EntityFrameworkCore;
using Spotify.API.Models;
//using Spotify.API.Models;

namespace Spotify.API.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<User> Users { get; set; }

        public DbSet<Song> Songs { get; set; }

        public DbSet<Favorite> Favorites { get; set; }
    }
}