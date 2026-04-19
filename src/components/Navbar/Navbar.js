import React, { useContext, useState } from 'react'
import './Navbar.css'
import { CharactersContext } from '../../context/CharactersContext'
import { Link } from 'react-router-dom'

export default function Navbar() {
  const { favorite, toogleFavorite } = useContext(CharactersContext)
  const [showFavs, setShowFavs] = useState(false)

  return (
    <div className='navbar'>
      <ul className='list-group'>
<Link to="/" className="nav-link">
  <li>Home</li>
</Link>
       

        <li onClick={() => setShowFavs(!showFavs)}>
          Favorite ({favorite.length})
        </li>
      </ul>

      {showFavs && favorite.length > 0 && (
        <ul className='favorites-dropdown'>
          {favorite.map((char) => (
            <li key={char.id} className="fav-item">
              {char.name}

              <span onClick={() => toogleFavorite(char)}>
                <i class="fa-solid fa-trash"></i>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}