import React from 'react'
import pic from '../assets/pic.png'
import "./userCard.css"
const UserCard = () => {
  return (
    <div className='user-container'>
      <p id='user-name'>React project</p>
      <img id='user-img' src={pic} alt="" />
      <p id='user-desc'>Description of component</p>

    </div>
  )
}

export default UserCard