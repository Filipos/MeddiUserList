import React from 'react';
import { useFilterContext } from '../context/filter-context';
import Button, { ButtonProps } from '../elements/button';

type ResetButtonProps = Partial<ButtonProps>;

const ResetButton: React.FC<ResetButtonProps> = ({ children }) => {
  const { resetFilter } = useFilterContext();

  return (
    <Button onClick={resetFilter}>
      {children ?? 'Reset Filters'}
    </Button>
  );
};

export default ResetButton;
