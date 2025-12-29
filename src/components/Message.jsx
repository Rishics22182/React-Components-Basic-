import React from 'react'

const Message = ({props}) => {
    // if(props){
    //     props = props;
    // }
    // else{
    //     props="No message";
    // }
  return (
    <div className="message">
        <p>
            Props : {props ? props : "No message"}
        </p>
    </div>
  )
}

export default Message