import React from 'react';

const spinnerStyle = {
  width: '40px',
  height: '40px',
  border: '5px solid #f3f3f3',
  borderTop: '5px solid #007BFF',
  borderRadius: '50%',
  animation: 'spin 1s linear infinite',
  margin: '20px auto'
};

const LoadingSpinner = () => (
  <>
    <style>
      {`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}
    </style>
    <div style={spinnerStyle}></div>
  </>
);

export default LoadingSpinner;
