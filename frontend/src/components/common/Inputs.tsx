'use client'

import { FieldError } from "react-hook-form"

interface InputsProps {
  id: string
  placeholder: string
  error?: FieldError
  type?: string
  label?: string
  activeLabel?: boolean
  children?: React.ReactNode
  disabled?: boolean
}

export function CustomInput({ id, placeholder, type = 'text', label, activeLabel = true, error, ...props }: InputsProps) {
  return (
    <div className="w-full flex flex-col ">
      {activeLabel && <label className="font-bold" htmlFor={id}>{label}</label>}
      <input
        autoComplete="off"
        className={`text-lg p-1.5 border-2 transition-colors duration-300 mt-2
        ${error ? "border-red-400 focus:border-red-400 focus:outline-none" : ""} 
        md:w-10/12 lg:w-12/12 outline-none focus:border-primary-dark border-bg-highlight rounded-md`}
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

export function CustomSelect({ id, placeholder, label, activeLabel = true, error, children, disabled, ...props }: InputsProps) {
  return (
    <div className="w-full flex flex-col">
      {activeLabel && <label className="font-bold" htmlFor={id}>{label}</label>}
      <select
        id={id}
        className={`mt-2 border-bg-highlight border rounded-md p-3 transition-transform duration-200 mx-auto w-full disabled:cursor-not-allowed disabled:bg-gray-200 disabled:border-gray-300 disabled:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-dark focus:border-transparent ${error ? "border-red-400 focus:ring-red-400" : ""}`}
        defaultValue={'none'}
        disabled={disabled}
        {...props}>
        <option value="none" disabled >{placeholder}</option>
        {children}
      </select>
      {error && (
        <div className="relative">
          <p className="text-red-600 text-sm absolute bg-white -top-3 left-3 px-1">{error.message}</p>
        </div>
      )}
    </div>
  )
}


export const Inputs = {
  CustomInput,
  CustomSelect
}