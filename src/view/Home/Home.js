import React, { useContext } from 'react'
import './Home.css'
import { CharactersContext } from '../../context/CharactersContext'
import { Link } from 'react-router-dom'

export default function Home() {
  const { characters, favorite, toogleFavorite } = useContext(CharactersContext)

  return (
    <div className="container">
      {characters.map((personajes) => {
        const isFavorite = favorite.some(fav => fav.id === personajes.id)

        return (
          <div className="card" key={personajes.id}>
            <div className="image">
              <img className="porfile" src={personajes.image} alt={personajes.name} />
            </div>

            <div className="bottom">
              <Link to={`/description/${personajes.id}`}>
                <div className="name">{personajes.name}</div>
              </Link>

<div 
  className="favorite"
  onClick={(e) => {
    e.preventDefault() 
    e.stopPropagation()
    toogleFavorite(personajes)
  }}
>
  <i 
    className={`fa-solid fa-heart ${isFavorite ? "active" : ""}`}
  ></i>
</div>
            </div>
          </div>
        )
      })}
    </div>
  )
}