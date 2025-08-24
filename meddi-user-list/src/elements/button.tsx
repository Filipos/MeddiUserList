import React from 'react';

export type ButtonProps = {
  children?: React.ReactNode;
  onClick: () => void;
};

const Button: React.FC<ButtonProps> = ({ children, onClick }) => {
  return (
    <button onClick={onClick} style={{ height: 32, padding: '0 16px', borderRadius: 8, border: '1px solid #ccc', backgroundColor: '#f5f5f5', cursor: 'pointer' }}>
      {children}
    </button>
  );
};

export default Button;