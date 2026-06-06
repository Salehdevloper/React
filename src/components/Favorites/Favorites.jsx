import "./Favorites.css";

import {
  FaGamepad,
  FaLaptopCode,
  FaDumbbell,
  FaCampground,
  FaMugHot
} from "react-icons/fa";

function Favorites() {
  return (
    <section
      id="favorites"
      className="favorites"
    >
        <div className="section-title">

  <h1 className="bg-title">FAVORITES</h1>

</div>
      <div className="bento-grid">

        <div className="bento-card game">

          <FaGamepad />

          <h3>Game</h3>

          <p>
            Gaming & Esports
          </p>

        </div>

        <div className="bento-card tea">

          <FaMugHot />

          <h3>Tea</h3>

          <p>
            Tea Lover
          </p>

        </div>

        <div className="bento-card gym">

          <FaDumbbell />

          <h3>Gym</h3>

          <p>
            Bodybuilding
          </p>

        </div>

        <div className="bento-card computer">

          <FaLaptopCode />

          <h3>Computer</h3>

          <p>
            Programming
          </p>

        </div>

        <div className="bento-card camping">

          <FaCampground />

          <h3>Camping</h3>

          <p>
            Nature & Adventure
          </p>

        </div>

      </div>

    </section>
  );
}

export default Favorites;