using Microsoft.AspNetCore.Mvc;
using Spotify.Web.Models;
using System.Text;
using System.Text.Json;

namespace Spotify.Web.Controllers
{
    public class AccountController : Controller
    {
        private readonly HttpClient _client;

        public AccountController()
        {
            _client = new HttpClient();

            _client.BaseAddress =
                new Uri("https://localhost:7041/");
        }

        // REGISTER PAGE
        [HttpGet]
        public IActionResult Register()
        {
            return View();
        }

        // REGISTER SAVE
        [HttpPost]
        public async Task<IActionResult> Register(RegisterViewModel model)
        {
            var json = JsonSerializer.Serialize(model);

            var content = new StringContent(
                json,
                Encoding.UTF8,
                "application/json");

            var response = await _client.PostAsync(
                "api/Account/register",
                content);

            if (response.IsSuccessStatusCode)
            {
                return RedirectToAction("Login");
            }

            ViewBag.Error = "Registration Failed";

            return View();
        }

        // LOGIN PAGE
        [HttpGet]
        public IActionResult Login()
        {
            return View();
        }

        // LOGIN CHECK
        [HttpPost]
        public async Task<IActionResult> Login(LoginViewModel model)
        {
            var json = JsonSerializer.Serialize(model);

            var content = new StringContent(
                json,
                Encoding.UTF8,
                "application/json");

            var response = await _client.PostAsync(
                "api/Account/login",
                content);

            if (response.IsSuccessStatusCode)
            {
                var result =
                    await response.Content.ReadAsStringAsync();

                var data =
                    JsonSerializer.Deserialize<UserData>(
                        result,
                        new JsonSerializerOptions
                        {
                            PropertyNameCaseInsensitive = true
                        });
                HttpContext.Session.SetInt32(
                    "UserId",
                    data.UserId
                );

                HttpContext.Session.SetString(
                    "UserName",
                    data.Name
                );

                return RedirectToAction(
                    "Index",
                    "Home");
            }

            ViewBag.Error = "Invalid Login";

            return View();
        }
        [HttpGet]
        public IActionResult ForgotPassword()
        {
            return View();
        }
        [HttpPost]
        public async Task<IActionResult> ForgotPassword(ForgotPasswordViewModel model)
        {
            var json = JsonSerializer.Serialize(model);

            var content = new StringContent(
                json,
                Encoding.UTF8,
                "application/json");

            var response = await _client.PostAsync(
                "api/Account/forgot-password",
                content);

            if (response.IsSuccessStatusCode)
            {
                return RedirectToAction("Login");
            }

            ViewBag.Error = "Password Reset Failed";

            return View();
        }

        public IActionResult Logout()
        {
            HttpContext.Session.Clear();

            return RedirectToAction(
                "Login",
                "Account");
        }
    }
}