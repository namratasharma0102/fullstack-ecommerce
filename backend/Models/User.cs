using System.Net;
using System.Text.Json.Serialization;

namespace backend.Models
{
    public class User
    {
        [JsonIgnore]
        public int UserID { get; set; }  // backend can set this automatically

        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? Email { get; set; }
        public string? Phone { get; set; }
        public string? Password { get; set; }

        public string? Address { get; set; }
        public string? City { get; set; }
        public string? PostalCode { get; set; }
        // Parameterless constructor for JSON deserialization
        public User() { }
        public User(int userId, string firstName, string lastName, string email, string phone, string password, string address = null, string city = null, string postalCode = null)
        {
            UserID = userId;
            FirstName = firstName;
            LastName = lastName;
            Email = email;
            Phone = phone;
            Password = password;
            Address = address;
            City = city;
            PostalCode = postalCode;
        }
        public bool CheckPassword(string password)
        {
            return Password == password; // temporary
        }
    }
}
