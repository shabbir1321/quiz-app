import "./Reviews.css";

function Reviews() {
  return (
    <section className="reviews">
      <span className="highligth">review</span>
      <h2>What our users say</h2>
      <p>Over 1,000 exam candidates have already trusted OPOMAP</p>

      <div className="reviews-grid">
        <div className="review-card">
           <h4>Nikhal Sharma</h4>
           <span>Inidan  Firefighter Candidate</span> <br />
           <div className="stars">
           <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
           </div>
          <p>
            “This platform helped me clear my firefighter exam on the first
            attempt. The simulations are very realistic.”
          </p>
         
        </div>

        <div className="review-card">
           <h4> Ankit Verma</h4>
           <span>Profesor</span> <br />
           <div className="stars">
           <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
           </div>
          <p>
            “The interactive maps and smart practice saved me a lot of time.
            Highly recommended.”
          </p>
         
        </div>

        <div className="review-card">
          <h4> Priya Singh</h4>
           <span>Software Engineer</span> <br />
           <div className="stars">
           <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
            <i className="fi fi-ss-star"></i>
           </div>

          <p>
            “Best exam preparation tool I’ve used so far. Clean UI and accurate
            questions.”
          </p>
          
        </div>
      </div>
    </section>
  );
}

export default Reviews;
