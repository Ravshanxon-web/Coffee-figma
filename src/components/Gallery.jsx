
import "./Gallery.css";

import gallery1 from "../assets/gallery1.png";
import gallery2 from "../assets/gallery2.png";
import gallery3 from "../assets/gallery3.png";
import gallery4 from "../assets/gallery4.png";
import gallery5 from "../assets/gallery5.png";
import gallery6 from "../assets/gallery6.png";

function Gallery() {
  return (
    <section className="gallery">
      <h2>Our Gallery</h2>

      <p>
        The coffee shop name generator is a great tool for those that are
        deliberating what to call their new coffee.
      </p>

      <div className="gallery-images">
        <div className="gallery-column">
          <img src={gallery1} alt="Coffee cup" />
          <img src={gallery2} alt="Coffee cup" />
        </div>

        <div className="gallery-column">
          <img src={gallery3} alt="Coffee latte" />
          <img src={gallery4} alt="Coffee with milk" />
        </div>

        <div className="gallery-column">
          <img src={gallery5} alt="Coffee on table" />
          <img src={gallery6} alt="Coffee splash" />
        </div>
      </div>

      <button className="load-more">LOAD MORE</button>
    </section>
  );
}

export default Gallery;
