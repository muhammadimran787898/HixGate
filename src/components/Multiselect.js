import React from 'react'
import Select from 'react-select'
import { Controller } from 'react-hook-form'
import { applicationOptions, defaultAppOptions } from '../dummyData/dummyData'

const Multiselect = ({ control, options, defaultSelectValue }) => {
  const isAdvancedOption = (option) => {
    return applicationOptions[1].options.some((advOption) => advOption.value === option.value)
  }

  const customStyles = {
    control: (provided) => ({
      ...provided,
      borderColor: '#e2e8f0',
      boxShadow: 'none',
      '&:hover': {
        borderColor: '#cbd5e0',
      },
    }),
    option: (provided, state) => ({
      ...provided,
      backgroundColor: state.isSelected ? '#edf2f7' : 'white',
      color: '#4a5568',
      '&:hover': {
        backgroundColor: '#e2e8f0',
      },
    }),
    multiValue: (provided, { data }) => ({
      ...provided,
      backgroundColor: isAdvancedOption(data) ? '#fef3c7' : '#aaf0c9',
    }),
    multiValueLabel: (provided, { data }) => ({
      ...provided,
      color: isAdvancedOption(data) ? '#92400e' : '#4a5568',
    }),
    multiValueRemove: (provided, { data }) => ({
      ...provided,
      color: isAdvancedOption(data) ? '#92400e' : '#4a5568',
      '&:hover': {
        backgroundColor: isAdvancedOption(data) ? '#fde68a' : '#cbd5e0',
        color: isAdvancedOption(data) ? '#78350f' : '#1a202c',
      },
    }),
  }

  return (
    <Controller
      name="applications"
      control={control}
      defaultValue={defaultSelectValue}
      render={({ field }) => (
        <Select
          isMulti
          options={options}
          value={field.value || []}
          onChange={(selected) => field.onChange(selected || [])}
          styles={customStyles}
          placeholder="Select options"
          className="basic-multi-select"
          classNamePrefix="select"
        />
      )}
    />
  )
}

export default Multiselect
