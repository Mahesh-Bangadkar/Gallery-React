import React from 'react'

const Card = (props) => {
  return (
    <div>
         <a href={props.elem.url} target='_blank'>
        <div className='  flex flex-col p-1 rounded justify-between w-40 h-50 items-center overflow-hidden '>
       
          <img src={props.elem.download_url} alt=""  className='w-40 h-40  rounded obejct-cover'/>
          <h1 className='mt-1 text-l font-semibold text-white'>{props.elem.author}</h1>
        </div></a>
    </div>
  )
}

export default Card
