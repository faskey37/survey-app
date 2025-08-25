import React from 'react'

export default function SurveyNav({ index, total, onPrev, onNext, onSubmit }) {
  return (
    <div className="nav">
      <button onClick={onPrev} disabled={index === 0}>Previous</button>
      <div>Question {index + 1} / {total}</div>
      {index < total - 1 ? (
        <button onClick={onNext}>Next</button>
      ) : (
        <button onClick={onSubmit}>Submit</button>
      )}
    </div>
  )
}
