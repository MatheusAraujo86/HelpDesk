import React from 'react';
import './Loading.css';

const Loading = () => {
  return (
    <div className="loading-container">
      <div className="spinner">
        <div className="spinner-inner" />
      </div>
      <p className="loading-text">Carregando...</p>
    </div>
  );
};

export const Skeleton = ({ className = '' }) => {
  return <div className={`skeleton ${className}`} />;
};

export default Loading;
