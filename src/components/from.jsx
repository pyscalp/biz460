// src/components/FormField.jsx
import React from 'react';

/**
 * Reusable FormField component for input and textarea with React Hook Form integration.
 * @param {object} props - Component props.
 * @param {string} props.label - The label for the form field.
 * @param {string} props.name - The name attribute for the input/textarea, used for React Hook Form registration.
 * @param {'text' | 'email' | 'textarea'} [props.type='text'] - The type of input field.
 * @param {object} props.register - The register function from React Hook Form.
 * @param {object} props.errors - The errors object from React Hook Form.
 * @param {string} [props.placeholder=''] - Placeholder text for the input.
 * @param {object} [props.validationRules={}] - Validation rules for React Hook Form.
 */
function FormField({ label, name, type = 'text', register, errors, placeholder = '', validationRules = {} }) {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-dark text-sm font-semibold mb-2">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea
          id={name}
          {...register(name, validationRules)}
          placeholder={placeholder}
          rows="4"
          className={`shadow appearance-none border rounded w-full py-2 px-3 text-dark leading-tight focus:outline-none focus:ring-2 focus:ring-primary ${errors[name] ? 'border-red-500' : 'border-gray-300'}`}
        ></textarea>
      ) : (
        <input
          type={type}
          id={name}
          {...register(name, validationRules)}
          placeholder={placeholder}
          className={`shadow appearance-none border rounded w-full py-2 px-3 text-dark leading-tight focus:outline-none focus:ring-2 focus:ring-primary ${errors[name] ? 'border-red-500' : 'border-gray-300'}`}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-xs italic mt-1">{errors[name].message}</p>
      )}
    </div>
  );
}

export default FormField;