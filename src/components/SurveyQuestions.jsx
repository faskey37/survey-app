import React from 'react'

export default function SurveyQuestion({ q, value, onChange }) {
  // q: question object from surveyData
  if (!q) return null

  const handleCheckbox = (opt) => {
    const arr = Array.isArray(value) ? [...value] : []
    const idx = arr.indexOf(opt)
    if (idx >= 0) arr.splice(idx, 1)
    else arr.push(opt)
    onChange(arr)
  }

  return (
    <div className="question">
      <h3 className="q-title">{q.question}</h3>

      {q.type === 'text' && (
        <input
          type="text"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="input"
        />
      )}

      {q.type === 'textarea' && (
        <textarea
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
          className="textarea"
        />
      )}

      {q.type === 'mcq' && !q.multiple && (
        <div className="options">
          {q.options.map((opt) => (
            <label key={opt} className="option">
              <input
                type="radio"
                name={`q-${q.id}`}
                value={opt}
                checked={value === opt}
                onChange={() => onChange(opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      )}

      {q.type === 'mcq' && q.multiple && (
        <div className="options">
          {q.options.map((opt) => (
            <label key={opt} className="option">
              <input
                type="checkbox"
                value={opt}
                checked={Array.isArray(value) && value.includes(opt)}
                onChange={() => handleCheckbox(opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      )}

      {q.type === 'rating' && (
        <div className="rating">
          {[1,2,3,4,5].map(n => (
            <label key={n}>
              <input
                type="radio"
                name={`rating-${q.id}`}
                value={n}
                checked={String(value) === String(n)}
                onChange={() => onChange(n)}
              />
              {n}
            </label>
          ))}
        </div>
      )}
    </div>
  )
}
