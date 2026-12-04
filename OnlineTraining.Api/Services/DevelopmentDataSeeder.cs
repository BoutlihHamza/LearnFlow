using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using OnlineTraining.Api.Models;

namespace OnlineTraining.Api.Services;

public static class DevelopmentDataSeeder
{
    private static readonly string[] CategoryNames =
    {
        "Software & Web Development",
        "Data & Artificial Intelligence",
        "Creative Design",
        "Business & Marketing",
        "Career & Personal Growth"
    };

    private static readonly CourseSeed[] Courses =
    {
        new("C# and .NET Fundamentals", 0, 0, "Build a strong foundation in C#, object-oriented programming, and modern .NET."),
        new("Building REST APIs with ASP.NET Core", 0, 0, "Design, build, and document practical REST APIs with ASP.NET Core."),
        new("React Essentials", 0, 1, "Create responsive interfaces with React components, hooks, and modern JavaScript."),
        new("Full-Stack Development with React and .NET", 0, 1, "Connect a React frontend to a .NET API and build a complete web application."),

        new("Python for Data Analysis", 1, 0, "Explore data cleaning, analysis, and reporting with Python and pandas."),
        new("Machine Learning: A Practical Introduction", 1, 1, "Learn core machine-learning ideas through approachable, practical examples."),
        new("Generative AI for Everyday Work", 1, 1, "Use generative AI thoughtfully to research, draft, and organize everyday work."),
        new("Data Visualization with Power BI", 1, 2, "Turn datasets into clear interactive reports and dashboards with Power BI."),

        new("UX Research from Interview to Insight", 2, 0, "Plan user interviews, synthesize findings, and turn research into design direction."),
        new("Figma: From Wireframe to Prototype", 2, 1, "Build polished wireframes and clickable prototypes in Figma."),
        new("Responsive Web Design with HTML and CSS", 2, 0, "Create accessible layouts that adapt gracefully to mobile and desktop screens."),
        new("Design Systems for Digital Products", 2, 2, "Create reusable design tokens, components, and guidelines for product teams."),

        new("Project Management Essentials", 3, 0, "Plan work, manage risks, and communicate progress across a project team."),
        new("Digital Marketing Strategy", 3, 1, "Build a practical digital marketing plan across content, search, and social channels."),
        new("Small Business Finance Basics", 3, 2, "Understand budgets, cash flow, pricing, and the numbers behind small businesses."),
        new("Customer Discovery for New Ideas", 3, 3, "Test business ideas by understanding customer needs and validating assumptions."),

        new("Confident Communication at Work", 4, 2, "Practice clear, constructive communication for everyday workplace situations."),
        new("Presentation Skills: Plan and Deliver", 4, 1, "Structure presentations and deliver them with clarity and confidence."),
        new("Time Management and Focus", 4, 0, "Build sustainable routines for prioritizing tasks and protecting focused work."),
        new("Critical Thinking and Problem Solving", 4, 3, "Use structured reasoning to investigate problems and compare possible solutions.")
    };

    private static readonly TrainerSeed[] Trainers =
    {
        new("demo.trainer.alex", "alex.morgan@example.test", "Software engineering and .NET"),
        new("demo.trainer.jordan", "jordan.patel@example.test", "Data science and artificial intelligence"),
        new("demo.trainer.taylor", "taylor.chen@example.test", "User experience and visual design"),
        new("demo.trainer.casey", "casey.brooks@example.test", "Business, marketing, and communication")
    };

    private static readonly ParticipantSeed[] Participants =
    {
        new("demo.student.01", "student01@example.test"),
        new("demo.student.02", "student02@example.test"),
        new("demo.student.03", "student03@example.test"),
        new("demo.student.04", "student04@example.test"),
        new("demo.student.05", "student05@example.test"),
        new("demo.student.06", "student06@example.test"),
        new("demo.student.07", "student07@example.test"),
        new("demo.student.08", "student08@example.test"),
        new("demo.student.09", "student09@example.test"),
        new("demo.student.10", "student10@example.test")
    };

    public static async Task SeedAsync(IServiceProvider services)
    {
        await using var scope = services.CreateAsyncScope();
        var serviceProvider = scope.ServiceProvider;
        var database = serviceProvider.GetRequiredService<ApplicationDbContext>();
        var userManager = serviceProvider.GetRequiredService<UserManager<User>>();
        var roleManager = serviceProvider.GetRequiredService<RoleManager<IdentityRole>>();

        await EnsureRoleAsync(roleManager, "Trainer");
        await EnsureRoleAsync(roleManager, "User");

        var categories = new List<Category>();
        foreach (var name in CategoryNames)
        {
            var category = await database.Categories.SingleOrDefaultAsync(c => c.Name == name);
            if (category is null)
            {
                category = new Category { Name = name };
                database.Categories.Add(category);
            }

            categories.Add(category);
        }

        await database.SaveChangesAsync();

        var trainers = new List<Trainer>();
        foreach (var seed in Trainers)
        {
            var trainer = await database.Trainers.SingleOrDefaultAsync(t => t.UserName == seed.UserName);
            if (trainer is null)
            {
                trainer = new Trainer
                {
                    UserName = seed.UserName,
                    Email = seed.Email,
                    Speciality = seed.Speciality,
                    EmailConfirmed = true
                };

                await CreateUserAsync(userManager, trainer);
            }

            await EnsureUserRoleAsync(userManager, trainer, "Trainer");
            trainers.Add(trainer);
        }

        var participants = new List<Participant>();
        foreach (var seed in Participants)
        {
            var participant = await database.Participants.SingleOrDefaultAsync(p => p.UserName == seed.UserName);
            if (participant is null)
            {
                participant = new Participant
                {
                    UserName = seed.UserName,
                    Email = seed.Email,
                    EmailConfirmed = true,
                    IsPro = false
                };

                await CreateUserAsync(userManager, participant);
            }

            await EnsureUserRoleAsync(userManager, participant, "User");
            participants.Add(participant);
        }

        for (var index = 0; index < Courses.Length; index++)
        {
            var seed = Courses[index];
            if (await database.Formations.AnyAsync(f => f.Title == seed.Title))
            {
                continue;
            }

            database.Formations.Add(new Formation
            {
                Title = seed.Title,
                Description = seed.Description,
                ImageFormation = "/course-thumbnail/image.png",
                Level = seed.Level,
                Language = seed.Language,
                Price = 29 + (index % 5 * 10),
                oldPrice = 49 + (index % 5 * 10),
                sutudent = 3,
                CategoryId = categories[seed.CategoryIndex].Id,
                TrainerId = trainers[seed.TrainerIndex].Id
            });
        }

        await database.SaveChangesAsync();

        for (var courseIndex = 0; courseIndex < Courses.Length; courseIndex++)
        {
            var course = await database.Formations.SingleAsync(f => f.Title == Courses[courseIndex].Title);
            for (var studentOffset = 0; studentOffset < 3; studentOffset++)
            {
                var participant = participants[(courseIndex + studentOffset * 3) % participants.Count];
                var alreadyEnrolled = await database.ParticipantFormations.AnyAsync(
                    enrollment => enrollment.FormationId == course.Id &&
                                  enrollment.ParticipantId == participant.Id);

                if (!alreadyEnrolled)
                {
                    database.ParticipantFormations.Add(new ParticipantFormation
                    {
                        FormationId = course.Id,
                        ParticipantId = participant.Id,
                        Progress = studentOffset * 25,
                        EnrollmentDate = DateTime.UtcNow.AddDays(-studentOffset)
                    });
                }
            }
        }

        await database.SaveChangesAsync();
        Console.WriteLine($"Demo data ready: {CategoryNames.Length} categories, {Courses.Length} courses, {Trainers.Length} trainers, {Participants.Length} students.");
    }

    private static async Task EnsureRoleAsync(RoleManager<IdentityRole> roleManager, string roleName)
    {
        if (await roleManager.RoleExistsAsync(roleName))
        {
            return;
        }

        var result = await roleManager.CreateAsync(new IdentityRole(roleName));
        if (!result.Succeeded)
        {
            throw new InvalidOperationException(
                $"Could not create role '{roleName}': {FormatErrors(result.Errors)}");
        }
    }

    private static async Task CreateUserAsync(UserManager<User> userManager, User user)
    {
        var result = await userManager.CreateAsync(user);
        if (!result.Succeeded)
        {
            throw new InvalidOperationException(
                $"Could not create demo user '{user.UserName}': {FormatErrors(result.Errors)}");
        }
    }

    private static async Task EnsureUserRoleAsync(
        UserManager<User> userManager,
        User user,
        string roleName)
    {
        if (await userManager.IsInRoleAsync(user, roleName))
        {
            return;
        }

        var result = await userManager.AddToRoleAsync(user, roleName);
        if (!result.Succeeded)
        {
            throw new InvalidOperationException(
                $"Could not assign role '{roleName}' to '{user.UserName}': {FormatErrors(result.Errors)}");
        }
    }

    private static string FormatErrors(IEnumerable<IdentityError> errors) =>
        string.Join("; ", errors.Select(error => $"{error.Code}: {error.Description}"));

    private sealed record CourseSeed(
        string Title,
        int CategoryIndex,
        int TrainerIndex,
        string Description)
    {
        public string Level => Title.Contains("Fundamentals", StringComparison.OrdinalIgnoreCase) ||
                               Title.Contains("Essentials", StringComparison.OrdinalIgnoreCase) ||
                               Title.Contains("Basics", StringComparison.OrdinalIgnoreCase) ||
                               Title.Contains("Introduction", StringComparison.OrdinalIgnoreCase)
            ? "Beginner"
            : "Intermediate";

        public string Language => "English";
    }

    private sealed record TrainerSeed(
        string UserName,
        string Email,
        string Speciality);

    private sealed record ParticipantSeed(
        string UserName,
        string Email);
}
