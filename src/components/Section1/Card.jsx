import React from "react"


const Card = () => {
  return (
    <div className='h-full overflow-hidden w-70 realtive rounded-4xl '>  
      <img 
  src="https://images.unsplash.com/photo-1579389083395-4507e98b5e67?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
  alt="accountant"
  className="w-full h-full object-cover rounded-4xl"/>
      <div className='absolute top-0 left-0 h-full w-full bg-red-900'>
        <h2>1</h2>
        <div>
          <p>iejjd9nndm dkdbdidn e keeb eje dudbd  e e ix  d e  eie8ei r riiixuxd  djjjr r r ux d rje</p>
          <button>satisfied</button>
          <button><i className="ri-arrow-right-up-line"></i></button>
        
        </div>
      </div>
    </div>
  )
}

export default Card