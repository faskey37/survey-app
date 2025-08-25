import { useLocation } from 'react-router-dom';
import SurveyResult from '../components/SurveyResult';
import styles from '../styles/result.module.css';

const Results = () => {
  const location = useLocation();
  const surveyData = location.state?.surveyData || {};

  return (
    <div className={styles.container}>
      <h1>Thank You!</h1>
      <p>Your feedback has been submitted successfully.</p>
      <SurveyResult data={surveyData} />
    </div>
  );
};

export default Results;