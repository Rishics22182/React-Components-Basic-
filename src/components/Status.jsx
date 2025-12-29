import React from 'react';

const Status = ({ isOnline }) => {
  return(
    <div className="status">
      <p>Status is {isOnline ? "Online" : "Offline"}</p>
    </div>
  )
};

export default Status;