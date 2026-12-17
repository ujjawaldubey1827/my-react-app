// """import { useState } from 'react'

// const App = () => {

//   const [title, setTitle] = useState('')
//   const [details, setDetails] = useState('')

//   const [task, setTask] = useState([])

//   const submitHandler = (e) => {
//     e.preventDefault()

//     const copyTask = [...task];

//     copyTask.push({ title, details })

//     setTask(copyTask)

//     setTitle('')
//     setDetails('')
//   }


//   const deleteNote = (idx) => {
//     const copyTask = [...task];

//     copyTask.splice(idx, 1)

//     setTask(copyTask)
//   }

//   return (
//     <div className='h-screen lg:flex bg-red-800 text-white'>

//       <form onSubmit={(e) => {
//         submitHandler(e)
//       }} className='flex gap-4 lg:w-1/2 p-10 flex-col items-start'>

//         <h1 className='text-4xl mb-2 font-bold'>Add Notes</h1>

//         {/* PEHLA INPUT FOR HEADING */}
//         <input
//           type="text"
//           placeholder='Enter Notes Heading'
//           className='px-5 w-full font-medium py-2 border-2 outline-none rounded '
//           value={title}
//           onChange={(e) => {
//             setTitle(e.target.value)
//           }}
//         />

//         {/* DETAILED VALA INPUT  */}
//         <textarea
//           type="text"
//           className='px-5 w-full font-medium h-32 py-2 flex items-start flex-row border-2 outline-none  rounded '
//           placeholder='Write Details here'
//           value={details}
//           onChange={(e) => {
//             setDetails(e.target.value)
//           }}
//         />

//         <button
//           className='bg-white active:scale-95 font-medium w-full outline-none  text-black px-5 py-2 rounded'
//         >
//           Add Note
//         </button>

//       </form>
//       <div className='lg:w-1/2 lg:border-l-2  p-10'>
//         <h1 className='text-4xl font-bold'>Recent Notes</h1>
//         <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
//           {task.map(function (elem, idx) {

//             return <div key={idx} className=" flex justify-between flex-col items-start relative h-52 w-40 bg-cover rounded-xl text-black pt-9 pb-4 px-4 bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')]">
//               <div>
//                 <h3 className='leading-tight text-lg font-bold'>{elem.title}</h3>
//                 <p className='mt-2 leading-tight text-xs font-semibold text-gray-600'>{elem.details}</p>
//               </div>
//               <button onClick={() => {
//                 deleteNote(idx)
//               }} className='w-full cursor-pointer active:scale-95 bg-red-500 py-1 text-xs rounded font-bold text-white'>Delete</button>
//             </div>
//           })}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default App"""

import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card';

const App = () => {

  const [userData, setUserData] = useState([]);

  const [index, setIndex] = useState(1)

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data)
  }

  useEffect(function () {
    getData()
  }, [index])


  let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx}>
        <Card elem={elem} />
      </div>
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      <div className='flex h-[82%] flex-wrap gap-4 p-2'>
        {printUserData}
      </div>

      <div className='flex justify-center gap-6 items-center p-4'>
        <button
          style={{ opacity: index == 1 ? 0.6 : 1 }}
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}
        >
          Prev
        </button>
        <h4>Page Number: {index}</h4>
        <button
          className='bg-amber-400 text-sm cursor-pointer active:scale-95 text-black rounded px-4 py-2 font-semibold'
          onClick={() => {
            setUserData([])

            setIndex(index + 1)

          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App