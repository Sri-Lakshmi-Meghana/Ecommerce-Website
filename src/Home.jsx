import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <h1>
          Welcome to Shop<span>Ease</span>
        </h1>
        <p>Fashion, electronics and groceries, all in one place.</p>
        <Link to="/fashion" className="hero-btn">
          Shop Now
        </Link>
      </section>
    </main>
  );
}

export default Home;