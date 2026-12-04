using Microsoft.AspNetCore.Identity;

namespace OnlineTraining.Api.Models
{
    public class User:IdentityUser
    {
        public string? PictureUrl { get; set; }
        public string? Bio {  get; set; }

    }
}
