import { Link } from 'react-router-dom';
import styles from '../styles/home.module.css';

const Home = () => {
  return (
    <div className={styles.container}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroTitle}>Welcome to SurveyApp</h1>
        <p className={styles.heroSubtitle}>Share your feedback with us and help shape better experiences!</p>
        
        <div className={styles.ctaContainer}>
          <Link to="/survey" className={styles.primaryButton}>
            Take Survey Now
            <span className={styles.buttonIcon}>→</span>
          </Link>
          
          <Link to="/results" className={styles.secondaryButton}>
            View Results
          </Link>
        </div>
      </div>

      <div className={styles.features}>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>📊</div>
          <h3>Easy to Use</h3>
          <p>Simple and intuitive interface</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>🔒</div>
          <h3>Secure</h3>
          <p>Your data is always protected</p>
        </div>
        <div className={styles.featureCard}>
          <div className={styles.featureIcon}>📱</div>
          <h3>Responsive</h3>
          <p>Works on all devices</p>
        </div>
      </div>
    </div>
  );
};

export default Home;