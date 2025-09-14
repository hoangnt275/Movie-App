import React from 'react'

const RatingInput = ({ onChange }) => {
  return (
    <div>
      <select
        className="rounded border"
        name="Rating"
        id="rating"
        onChange={onChange}
      >
        <option>All</option>
        <option>0 - 49</option>

        <option>50 - 69</option>

        <option>70 - 100</option>
      </select>
    </div>
  )
}

export default RatingInput
