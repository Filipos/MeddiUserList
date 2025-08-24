import React from 'react';
import { useFilterContext } from '../context/filter-context';

type TextInputProps = {
  name: string;
  placeholder?: string;
};

const TextInput: React.FC<TextInputProps> = ({ name, placeholder }) => {
  const { filterMap, updateFilter } = useFilterContext();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateFilter(name, e.target.value);
  };

  return (
    <input
      type="text"
      name={name}
      value={filterMap[name] ?? ''}
      onChange={handleChange}
      placeholder={placeholder}
      style={{ width: 200, padding: 8, borderRadius: 8, border: '1px solid #ccc' }}
    />
  );
};

export default TextInput;