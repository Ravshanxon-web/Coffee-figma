
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import products from "../products.js";
import "./Offer.css";

function Offer() {
  return (
    <section className="offer">

      <div className="offer-header">
        <div>
          <h2>That is Our Best Offer</h2>
          <p>
            A coffee shop will help you to tell the audience what your
            business.
          </p>
        </div>

        <div className="offer-arrows">
          <button>
            <FiChevronLeft />
          </button>

          <button>
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="offer-products">
        {products.map((product) => (
          <div className="product-card" key={product.name}>

            <img src={product.image} alt={product.name} />

            <h4>{product.price}</h4>

            <h3>{product.name}</h3>

            <p>
              Coffee that's always you handle
              <br />
              your own the way you like.
            </p>

            <div className="product-actions">

              <div className="quantity">
                <span>1</span>

                <div>
                  <button>+</button>
                  <button>−</button>
                </div>
              </div>

              <button className="delivery-btn">
                Get Delivery
              </button>

            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Offer;
