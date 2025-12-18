import React, { useEffect, useState } from 'react'
import axios from 'axios';
const GetData = () => {

const [posts, setPosts] = useState([])
const [selectedoptions, setSelectedOptions] = useState("")

    const fetchData = async () => {
        try {
            axios.get('https://jsonplaceholder.typicode.com/posts')
                .then(function (response) {
                    // handle success

                    setPosts(response.data)
                })
                .catch(function (error) {
                    // handle error
                    console.log(error);
                })
                .finally(function () {
                    // always executed
                });
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };
  useEffect(() => {
  fetchData();
}, []);

    console.log(posts, "Posts Data") 

    const filteredData = posts.filter((items) =>
    {
        if(selectedoptions === "")
        {
            return items;
        }
        else
        {
            return items.userId === parseInt(selectedoptions)
        }
    }
    )


  return (
   <div>
    <select name="Dropdown" id="dropdown" onChange={(e) => setSelectedOptions(e.target.value)}>
   <option value="">Select</option>
   <option value={1}>Noor</option> 
   <option value={2}>Rabi</option> 
   <option value={3}>Iqra</option> 
   <option value={4}>Ayesha</option> 
   <option value={5}>Eman</option> 
   </select>


   {filteredData && filteredData.map((items) =>
(
    <div className="card">
 key= {items.id}
 <p> {items.title}</p>
 <p>{items.body}</p>
 <h2>{items.userId === 1 ? "Noor" :items.userId === 2 ? "Rabi": items.userId === 3 ? "Iqra" :items.userId === 4 ? "Ayesha" : items.userId === 5 ? "eman" : items.userId}</h2>
 </div>
 ))}

   </div>
   
  )

}




export default GetData