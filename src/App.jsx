import React, { useState } from 'react'
import { use } from 'react'
import { toast, ToastContainer } from 'react-toastify'


export default function App() {

  let [todoList, setTodoList] = useState([])

  let todoData = (e) => {
    let iname = e.target.iname.value
    
    if (!todoList.includes(iname) && iname!='') {
      setTodoList([...todoList, iname])
      toast.success("todo is inserted")
      e.target.reset()
    }
    else if(iname=='')
    {
      toast.error('data  inserted is blank')
    }
    else {
      toast.error("data is already inserted")
    }
    e.preventDefault()
  }

  let deleteTodoRow = ({ currentIndex }) => {
    let data = [...todoList]
    if (confirm("are you sure delete todo")) {
      data.splice(currentIndex, 1)
      setTodoList(data)
      toast.success('delet row')
    }

  }



  return (
    <div className='max-w-[600px] mx-auto border-2 rounded-[8px] mt-[100px] p-[20px]'>
      <ToastContainer />
      <form onSubmit={todoData}>
        <div className='flex gap-[10px]'>
          <input type='text' name='iname' placeholder='input value' className=' px-[10px] border-[1px] rounded-[5px] w-[84%]' />
          <button className='p-[5px_10px] text-white rounded-[5px] text-[16px] bg-green-500 cursor-pointer hover:bg-green-300'>Add List</button>
        </div>
      </form>
      {
        todoList.map((items, index) => {
          return (
            todoList.length>=1?
            <div className='py-[10px] flex justify-between  items-center' key={index}>
              <div className='flex items-center gap-[20px] w-[80%]' >
                <input type='checkbox' />
                <h3>{items}</h3>
              </div>
              <button onClick={() => deleteTodoRow(index)} className='text-red-400 p-[5px_10px] text-[16px] rounded-[5px] border-[1px]  cursor-pointer hover:bg-red-500 hover:text-white'>delete</button>
            </div>
            :
             <div className='py-[10px] flex justify-between  bg-red-400 px-[10px]  items-center' key={index}>
              <h3>data is not present</h3>
            </div>
            

          )
        })
      }

    </div>
  )
}
