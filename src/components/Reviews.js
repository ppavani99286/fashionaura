function Reviews() {
  const reviews = [
    {
      name: "Priya",
      review: "Amazing quality and stylish designs. Highly recommended!"
    },
    {
      name: "Sneha",
      review: "The dresses fit perfectly and delivery was fast."
    },
    {
      name: "Ananya",
      review: "Premium look at affordable prices. Loved shopping here."
    }
  ];

  return (
    <section id="reviews" className="reviews">
      <h2>Customer Reviews</h2>

      <div className="review-grid">
        {reviews.map((item, index) => (
          <div className="review-card" key={index}>
            <h3>{item.name}</h3>
            <p>⭐⭐⭐⭐⭐</p>
            <p>{item.review}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;