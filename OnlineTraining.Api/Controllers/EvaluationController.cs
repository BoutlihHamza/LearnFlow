using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

using Microsoft.AspNetCore.Authorization;
using OnlineTraining.Api.Models;
using System.Security.Claims;
using OnlineTraining.Api.Models.DTOs;

namespace OnlineTraining.Api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EvaluationController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public EvaluationController(ApplicationDbContext context)
        {
            _context = context;
        }


        [HttpPost("add-review")]
        public async Task<IActionResult> AddEvaluation([FromBody] EvaluationModel model)
        {
            var participantId = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
            if (participantId == null)
            {
                return BadRequest("Participant ID not found.");
            }

            var formation = await _context.Formations.FindAsync(model.FormationId);
            if (formation == null)
            {
                return NotFound("Formation not found.");
            }
            // Check if the participant has already evaluated the Formation
            var existingEvaluation = await _context.Evaluations
                .Where(e => e.ParticipantId == participantId && e.FormationId == model.FormationId)
                .FirstOrDefaultAsync();

            if (existingEvaluation != null)
            {
                // Update existing evaluation
                existingEvaluation.Rating = model.Rating;
                existingEvaluation.Review = model.Review;
                await _context.SaveChangesAsync();
                return Ok("Evaluation updated successfully.");
            }

            // Create a new Evaluation
            var evaluation = new Evaluation
            {
                ParticipantId = participantId,
                FormationId = model.FormationId,
                Rating = model.Rating,
                Review = model.Review,
                DateTime = DateTime.UtcNow
            };
            _context.Evaluations.Add(evaluation);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetEvaluation), new { id = evaluation.Id }, evaluation);

        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetEvaluation(int id)
        {
            var evaluation = await _context.Evaluations.FindAsync(id);
            if (evaluation == null)
            {
                return NotFound();
            }
            return Ok(evaluation);
        }
    }
}