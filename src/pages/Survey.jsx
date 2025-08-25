import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import SurveyForm from '../components/SurveyForm';
import styles from '../styles/surveyForm.module.css';

const Survey = () => {
  const navigate = useNavigate();
  const [submittedData, setSubmittedData] = useState(null);

  const handleSubmit = (data) => {
    setSubmittedData(data);
    navigate('/results', { state: { surveyData: data } });
  };

  return (
    <div className={styles.container}>
      <h1>Survey Page</h1>
      <SurveyForm onSubmit={handleSubmit} />
    </div>
  );
};

export default Survey;