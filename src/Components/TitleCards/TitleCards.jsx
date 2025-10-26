import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import cards_data from '../../assets/cards/Cards_data'
import { Link } from 'react-router-dom'
const TitleCards = ({title,category}) => {
  const cardref = useRef()
  const [apidata,setApidata] = useState([])
  const handleWheel=(event)=>{
      event.preventDefault()
      cardref.current.scrolleft += event.deltaY
  }
  useEffect(()=>{
    const options = {
      method: 'GET',
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIxNjQ0YTQwZWRkZmVjZmVmNjhkNTYxNzU1ZGRjOTkyYyIsIm5iZiI6MTc2MDY5MDIwMi41ODUsInN1YiI6IjY4ZjIwMDFhMWFjYjcyNjhkYjU5MTA2OCIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.MS3HxShcQ7C8p752Qg0b6Sd5Go2a_tIyv3NU3YVK22c'
      }
    };

    fetch(`https://api.themoviedb.org/3/movie/${category ? category : 'now_playing'}?language=en-US&page=1`, options)
      .then(res => res.json())
      .then(res => setApidata(res.results))
      .catch(err => console.error(err));

    // cardref.current.addEventListener('wheel',handleWheel)
  },[])
  return (
    <div className='titlecards'>
      <h2>{(title)?title:'Popular on Netflix'}</h2>
      <div className="card-list">
        {
          apidata.map((Element,index)=>{
            return(
              <Link to={`/player/${Element.id}`} ref={cardref} className="card" key={index}>
                <img src={`https://image.tmdb.org/t/p/original`+Element.backdrop_path} alt="" />
                <p>{Element.original_title}</p>
              </Link>
            )
          })
        }
      </div>
    </div>
  )
}

export default TitleCards