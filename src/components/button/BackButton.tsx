import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BackButton: React.FC = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <button className="back" type="button" onClick={handleGoBack} aria-label="Go back">
      <ChevronLeft aria-hidden="true" size={18} strokeWidth={2.5} />
    </button>
  );
};

export default BackButton;
