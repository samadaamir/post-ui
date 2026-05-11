import React, { useEffect, useState } from 'react'

const Card = () => {
    const [liked, setLiked] = useState({})
    const [data, setData] = useState([])
  

    async function posts(props) {
        const response = await fetch('https://picsum.photos/v2/list?page=3&limit=100');
        const final = await response.json()
        setData(final);
    }
      useEffect(()=>{
        posts()
    },[])

    const handleLike=(id)=>{
        setLiked((prev)=>({
            ...prev,
            [id]:!prev[id]

        }))
    }
    return (
        <div className='main'>
            {
                data.map((items)=>{
                    return(
                    <div className="card" key={items.id}>
                <div className="image">
                    <img src={items.download_url}/>
                </div>
                <div className='lower'>
                    <h3 className='photographer-name'>{items.author}</h3>
                    <span
                        className='heart-icon'
                        onClick={()=>handleLike(items.id)}
                        style={{color:liked[items.id] 
                            ? 'red'
                            :'white'}}
                    >
                        &#10084;
                    </span>
                </div>
            </div>
                 ) })
            }
        </div>
    )
}

export default Card