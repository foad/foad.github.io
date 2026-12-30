import { Hero } from "../components/hero";
import { Nav } from "../components/nav";
import { Footer } from "../components/footer/footer";
import { FeaturedProjects } from "../components/projects/featured-projects";
import { Favourites } from "../components/favourites/favourites";
import { CareerHighlight } from "../components/career/career-highlight";
import styles from "../app.module.css";

export const Home = () => {
  return (
    <div className={styles.page}>
      <header>
        <Nav />
      </header>
      <main className={styles.main}>
        <Hero />
        <FeaturedProjects />
        <Favourites />
        <CareerHighlight />
      </main>
      <Footer />
    </div>
  );
};
