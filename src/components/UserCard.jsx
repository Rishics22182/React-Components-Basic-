import React from 'react'

export const UserCard = ({username,age}) => {
  return (
      <div className="usercard">
          <p>User name {username} <br/>
          Age {age}</p>
      </div>
  )
}
export default UserCard;