const surveyData = [
  { id: 1, type: 'text', question: 'What is your name?' },
  {
    id: 2,
    type: 'mcq',
    question: 'How satisfied are you with our product?',
    options: ['Very satisfied', 'Satisfied', 'Neutral', 'Unsatisfied']
  },
  {
    id: 3,
    type: 'mcq',
    question: 'Which features do you use? (Select all that apply)',
    options: ['Search', 'Filters', 'Wishlist', 'Checkout'],
    multiple: true
  },
  { id: 4, type: 'textarea', question: 'Any feedback or suggestions?' },
  { id: 5, type: 'rating', question: 'Rate your overall experience (1-5)' }
]

export default surveyData
