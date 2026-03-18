import React from 'react';

interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  color?: 'primary' | 'secondary' | 'danger' | 'success';
  type?: 'button' | 'submit' | 'reset';
}

const Button = ({ children, onClick, color = 'primary', type = 'button' }: Props) => {
  return (
    <button className={`custom-btn btn-${color}`} onClick={onClick} type={type}>
      {children}
    </button>
  );
};

export default Button;
