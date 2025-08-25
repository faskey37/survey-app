import { Link } from 'react-router-dom';
import styles from '../styles/navbar.module.css';

const Navbar = () => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContent}>
        <Link to="/" className={styles.logo}>SurveyApp</Link>
        <div className={styles.links}>
          <Link to="/" className={styles.link}>Home</Link>
          <Link to="/survey" className={styles.link}>Take Survey</Link>
          <Link to="/results" className={styles.link}>Results</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;