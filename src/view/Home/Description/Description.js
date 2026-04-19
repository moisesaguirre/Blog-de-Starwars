import React, { useContext, useEffect } from 'react'
import "./Description.css"
import { CharactersContext } from '../../../context/CharactersContext'
import { useParams } from 'react-router-dom'

export default function Description() {
    const {profile, idCharacters}= useContext(CharactersContext)
    const {id}=useParams()

    useEffect(()=>{
        idCharacters(id)
    },[id])
    return (
        <div className='content-description'>
            <div className='description'>
                <div className='description-image'>
                    <img className="img" src={profile.image} alt='' />
                </div>
                <div className='content'>
                    <ul>
                        <li>Nombre: {profile.name}</li>
                        <li>Genero: {profile.gender}</li>
                        <li>Altura: {profile.height}</li>
                        <li>Especie: {profile.species}</li>
                        <li>Planeta: {profile.homeworld}</li>
                        <li>Caracteristicas: {profile.cybernetics}</li>
                    </ul>

                </div>
            </div>
        </div>
    )
}
