using backend.Models;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Data;
using Microsoft.Data.SqlClient;

namespace backend.Repositories
{
    public class OrderRepository : IListRepository<Order>
    {
        private readonly IConfiguration _configuration;
        private readonly string _connectionString;

        public OrderRepository(IConfiguration configuration)
        {
            _configuration = configuration;
            _connectionString = _configuration.GetConnectionString("DefaultConnection")
                                ?? throw new ArgumentNullException("Connection string not found");
        }

        public IEnumerable<Order> GetAll()
        {
            string query = @"SELECT OrderID, DateTime, TotalPrice, Status, UserID FROM dbo.[Orders]";
            var orders = new List<Order>();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                conn.Open();
                using (SqlCommand cmd = new SqlCommand(query, conn))
                using (SqlDataReader reader = cmd.ExecuteReader())
                {
                    while (reader.Read())
                    {
                        orders.Add(new Order(
                            reader.GetInt32(0),                          // OrderID
                            reader.GetDateTime(1),                        // DateTime
                            reader.GetDecimal(2),                         // TotalPrice
                            (OrderStatus)reader.GetInt32(3),              // Status (enum as int)
                            reader.GetInt32(4)                            // UserID
                        ));
                    }
                }
            }

            return orders;
        }

        public List<Order> GetById(int userId)
        {
            string query = @"SELECT OrderID, DateTime, TotalPrice, Status, UserID FROM dbo.[Orders] WHERE UserID = @UserID";
            var orders = new List<Order>();

            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                conn.Open();
                using (SqlCommand cmd = new SqlCommand(query, conn))
                {
                    cmd.Parameters.AddWithValue("@UserID", userId);
                    using (SqlDataReader reader = cmd.ExecuteReader())
                    {
                        while (reader.Read())
                        {
                            orders.Add(new Order(
                                reader.GetInt32(0),
                                reader.GetDateTime(1),
                                reader.GetDecimal(2),
                                (OrderStatus)reader.GetInt32(3),
                                reader.GetInt32(4)
                            ));
                        }
                    }
                }
            }

            return orders;
        }

        public bool Add(Order order)
        {
            string query = @"INSERT INTO dbo.[Orders] 
                             (DateTime, TotalPrice, Status, UserID) 
                             VALUES (@DateTime, @TotalPrice, @Status, @UserID)";

            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                conn.Open();
                using (SqlCommand cmd = new SqlCommand(query, conn))
                {
                    order.DateTime = DateTime.Now;

                    cmd.Parameters.AddWithValue("@DateTime", order.DateTime);
                    cmd.Parameters.AddWithValue("@TotalPrice", order.TotalPrice);
                    cmd.Parameters.AddWithValue("@Status", (int)order.Status);  // enum -> int
                    cmd.Parameters.AddWithValue("@UserID", order.UserID);

                    cmd.ExecuteNonQuery();
                }
            }

            return true;
        }

        public bool Update(Order order)
        {
            string query = @"UPDATE dbo.[Orders] 
                             SET DateTime = @DateTime,
                                 TotalPrice = @TotalPrice,
                                 Status = @Status,
                                 UserID = @UserID
                             WHERE OrderID = @OrderID";

            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                conn.Open();
                using (SqlCommand cmd = new SqlCommand(query, conn))
                {
                    cmd.Parameters.AddWithValue("@OrderID", order.OrderID);
                    cmd.Parameters.AddWithValue("@DateTime", order.DateTime);
                    cmd.Parameters.AddWithValue("@TotalPrice", order.TotalPrice);
                    cmd.Parameters.AddWithValue("@Status", (int)order.Status);
                    cmd.Parameters.AddWithValue("@UserID", order.UserID);

                    int rowsAffected = cmd.ExecuteNonQuery();
                    return rowsAffected > 0;
                }
            }
        }

        public bool Delete(int orderId)
        {
            string query = @"DELETE FROM dbo.[Orders] WHERE OrderID = @OrderID";

            using (SqlConnection conn = new SqlConnection(_connectionString))
            {
                conn.Open();
                using (SqlCommand cmd = new SqlCommand(query, conn))
                {
                    cmd.Parameters.AddWithValue("@OrderID", orderId);
                    int rowsAffected = cmd.ExecuteNonQuery();
                    return rowsAffected > 0;
                }
            }
        }

        public Order GetObjById(int id)
        {
            throw new NotImplementedException();
        }
    }
}
