using Microsoft.AspNetCore.Mvc;
using Spotify.API.Data;
using Spotify.API.Models;

namespace Spotify.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FavoriteController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public FavoriteController(ApplicationDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        public IActionResult AddFavorite(Favorite favorite)
        {
            var alreadyExists =
                _context.Favorites
                .FirstOrDefault(x =>

                    x.UserId == favorite.UserId &&
                    x.SongId == favorite.SongId);

            if (alreadyExists == null)
            {
                _context.Favorites.Add(favorite);

                _context.SaveChanges();
            }

            return Ok();
        }

        [HttpGet("{userId}")]
        public IActionResult GetFavorites(int userId)
        {
            var favorites =
                _context.Favorites
                .Where(x => x.UserId == userId)
                .ToList();

            return Ok(favorites);
        }

        [HttpDelete("{userId}/{songId}")]
        public IActionResult RemoveFavorite(int userId, int songId)
        {
            var favorite =
                _context.Favorites
                .FirstOrDefault(x =>

                    x.UserId == userId &&
                    x.SongId == songId);

            if (favorite != null)
            {
                _context.Favorites.Remove(favorite);

                _context.SaveChanges();
            }

            return Ok();
        }
    }
}