import React, { useState } from 'react'

const Dropdown = ({register, errors, options, id, label}) => {
  const [selectedValue, setSelectedValue] = useState<string>("")

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedValue(event.target.value)
  }

  return (
    <div>
      <label htmlFor={id} className="block mb-2 font-medium">
        {label}
      </label>
      
      <select
        id={id}
        {...register(id)}
        value={selectedValue}
        onChange={handleChange}
        className={`border border-gray-300 rounded-md px-3 py-2 w-full  `}
      >
        <option value="" disabled className="text-gray-400">
         Choose an option
        </option>
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {errors[id] && (
        <p className="text-sm text-red-600">{errors[id].message}</p>
      )}
    </div>
  )
}

export default Dropdown
