import { useState } from 'react';
import styles from '../styles/surveyForm.module.css';

const SurveyForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: '',
    feedback: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className={styles.formContainer}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h2 className={styles.formTitle}>Customer Feedback Survey</h2>
        <p className={styles.formDescription}>We value your opinion. Please take a moment to share your experience.</p>
        
        <div className={styles.formGroup}>
          <label htmlFor="name" className={styles.label}>
            Full Name:
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={styles.inputField}
            placeholder="Enter your name"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="email" className={styles.label}>
            Email Address:
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={styles.inputField}
            placeholder="your.email@example.com"
            required
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="rating" className={styles.label}>
            Satisfaction Rating:
          </label>
          <select
            id="rating"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className={styles.selectField}
            required
          >
            <option value="">How would you rate your experience?</option>
            {[1, 2, 3, 4, 5].map(num => (
              <option key={num} value={num}>
                {num} - {num === 1 ? 'Poor' : num === 5 ? 'Excellent' : 'Good'}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="feedback" className={styles.label}>
            Your Feedback:
          </label>
          <textarea
            id="feedback"
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            className={styles.textareaField}
            rows="5"
            placeholder="Share your thoughts..."
          />
        </div>

        <div className={styles.buttonContainer}>
          <button type="submit" className={styles.submitButton}>
            Submit Feedback
          </button>
        </div>
      </form>
    </div>
  );
};

export default SurveyForm;