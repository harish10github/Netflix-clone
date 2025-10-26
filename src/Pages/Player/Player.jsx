import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow_icon from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'
const Player = () => {
  const navigate = useNavigate()
  const {id} = useParams()
  const [apidata,setapidata] = useState({
    name:"",
    key:"",
    published_at:"",
    type:""
  })
  useEffect(()=>{
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNjQ0YTQwZWRkZmVjZmVmNjhkNTYxNzU1ZGRjOTkyYyIsIm5iZiI6MTc2MDY5MDIwMi41ODUsInN1YiI6IjY4ZjIwMDFhMWFjYjcyNjhkYjU5MTA2OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.MS3HxShcQ7C8p752Qg0b6Sd5Go2a_tIyv3NU3YVK22c'
      }
    };

    fetch(`https://api.themoviedb.org/3/movie/${id}/videos?language=en-US`, options)
      .then(res => res.json())
      .then(res => setapidata(res.results[0]))
      .catch(err => console.error(err));
  },[])

  return (
    <div className='player'>
      <img src={back_arrow_icon} alt="" onClick={()=>{navigate('/')}} />
      <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apidata.key}`} frameborder="0" title='trailer' allowFullScreen></iframe>
      <div className="player-info">
        <p>{apidata.published_at.slice(0,10)}</p>
        <p>{apidata.name}</p>
        <p>{apidata.type}</p>
      </div>
    </div>
  )
}

export default Player