import styles from '../styles/result.module.css';

const SurveyResult = ({ data }) => {
  return (
    <div className={styles.resultContainer}>
      <h3>Survey Results</h3>
      <div className={styles.resultItem}>
        <span>Name:</span>
        <span>{data.name}</span>
      </div>
      <div className={styles.resultItem}>
        <span>Email:</span>
        <span>{data.email}</span>
      </div>
      <div className={styles.resultItem}>
        <span>Rating:</span>
        <span>{data.rating}/5</span>
      </div>
      <div className={styles.resultItem}>
        <span>Feedback:</span>
        <p>{data.feedback}</p>
      </div>
    </div>
  );
};

export default SurveyResult;