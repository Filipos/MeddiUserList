import React from 'react';
import { useUserList } from '../context/user-list-context';
import Button, { ButtonProps } from './button';

type ReloadButtonProps = Partial<ButtonProps>;

const ReloadButton: React.FC<ReloadButtonProps> = ({ children, onClick }) => {
  const { handlerMap } = useUserList();

  const handleReload = () => {
    handlerMap?.load();
  };

  return (
    <Button onClick={handleReload}>
      {children ?? 'Reload Data'}
    </Button>
  );
};

export default ReloadButton;