import React from 'react';

interface InfoButtonProps {
  text: string;
}

const InfoButton: React.FC<InfoButtonProps> = ({ text }) => {
  return (
    <span className="info-button">
      i
      <span className="tooltip">{text}</span>
    </span>
  );
};

export default InfoButton;
