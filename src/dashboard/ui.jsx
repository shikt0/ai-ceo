import React from 'react';

export function Tag({ value }) {
  return (
    <span className={'tag ' + value.toLowerCase().replaceAll(' ', '-')}>
      <i />
      {value}
    </span>
  );
}

export function Btn({ children, onClick, primary = false, ...rest }) {
  return (
    <button className={'btn ' + (primary ? 'primary' : '')} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export function Card({ children, cls = '' }) {
  return <section className={'card ' + cls}>{children}</section>;
}
