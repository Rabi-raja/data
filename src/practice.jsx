import React from 'react'
import { useState } from 'react'

const ToDoList = () => {


const [inputU, setInputU] = useState("");
const [addTask, setAddTask] =useState([]);
const [del, setDel] = useState("");


const handleInput = () =>
{
setAddTask([...addTask, inputU])
}

   
const delBtn = (item, index) =>
{
    
    const filteredlist= addTask.filter((item, i) => i !== index) 
    {
        
setAddTask(filteredlist)
    
}
}

  return (
    
<div className="todolist">
<input type="text" name="inputU" id="inputU" 
value={inputU} onChange={(e) => setInputU(e.target.value)} />


<button onClick={handleInput}>Add</button>
 {addTask.map((item, index) =>

    <div className="list">
    <p>{item.index}</p>
<p>{item}</p>




<button onClick= {() => delBtn(item,index)}>Delete</button>

</div>)
}
</div>
 


  )
}


export default ToDoList