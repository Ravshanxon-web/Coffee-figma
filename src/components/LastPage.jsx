
import { GiCoffeeCup } from "react-icons/gi";
import {
  FiPhone,
  FiTwitter,
  FiFacebook,
  FiInstagram,
  FiLinkedin
} from "react-icons/fi";

import "./LastPage.css";

function LastPage() {
  return (
    <section className="last-page">

      <div className="last-container">

        <div className="last-about">
          <h2>
            <GiCoffeeCup />
            Coffee
          </h2>

          <p>
            Creating a catchy tagline
            <br />
            coffee shop business growth.
          </p>

          <span>
            <FiPhone />
            +8801742-527137
          </span>
        </div>

        <div className="last-links">
          <h3>CATEGORIES</h3>

          <a href="#">Ashley Szeker es Art</a>
          <a href="#">Merchandise</a>
          <a href="#">Gift Certificates</a>
        </div>

        <div className="last-links">
          <h3>INFORMATION</h3>

          <a href="#">Coffee Beans</a>
          <a href="#">Contact Us</a>
          <a href="#">Blog</a>
        </div>

        <div className="last-follow">
          <h3>FOLLOW US</h3>

          <div className="last-socials">
            <a href="#"><FiTwitter /></a>
            <a href="#"><FiFacebook /></a>
            <a href="#"><FiInstagram /></a>
            <a href="#"><FiLinkedin /></a>
          </div>
        </div>

      </div>

      <div className="last-bottom">
        <p>
          Copyright © 2021 Coffee, All rights reserved.
          Present by MoxCreative.
        </p>
      </div>

    </section>
  );
}

export default LastPage;
