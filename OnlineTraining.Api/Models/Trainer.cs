namespace OnlineTraining.Api.Models
{
    public class Trainer:User
    {
        public string Speciality { get; set; }
        public ICollection<Formation>? Formations { get; set; } = new List<Formation>();

    }
}
