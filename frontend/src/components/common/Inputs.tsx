'use client'

import { FieldError } from "react-hook-form"


interface InputsProps {
  id: string
  placeholder: string
  error?: FieldError
  type?: string
  label?: string
  activeLabel?: boolean
}

export default function CustomInput({ id, placeholder, type = 'text', label, activeLabel = true, error, ...props }: InputsProps) {
  return (
    <div className="w-full flex flex-col my-2">
      {activeLabel && <label className="font-bold" htmlFor={id}>{label}</label>}
      <input
        autoComplete="off"
        className={`text-lg p-1.5 border-b-2 transition-colors duration-300 mt-2
        ${error ? "border-red-400 focus:border-red-400 focus:outline-none" : ""} 
        md:w-10/12 lg:w-12/12 outline-none focus:border-primary-dark border-bg-highlight`}
        id={id}
        placeholder={placeholder}
        type={type}
        {...props} />
      {error && (
        <div className="relative">
          <p className="text-red-600 text-sm absolute bg-white -top-3 left-3 px-1">{error.message}</p>
        </div>
      )}
    </div>
  )
}
