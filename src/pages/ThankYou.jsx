import React from 'react'
import { Link } from 'react-router-dom'

export default function ThankYou(){
  return (
    <div className="thanks">
      <h2>Thank you!</h2>
      <p>Your responses were submitted.</p>
      <Link to="/"><button>Back to Home</button></Link>
    </div>
  )
}
