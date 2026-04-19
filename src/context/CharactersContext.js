
import { createContext, useEffect, useState } from "react";


export const CharactersContext = createContext()

const UserProvider = ({ children }) => {
    const [characters, setCharacters] = useState([])
    const [profile, setProfile] = useState([null])
    const [favorite, setFavorite] = useState([])

    const getCharacters = () => {
        fetch('https://akabab.github.io/starwars-api/api/all.json', {
            method: 'GET',

        })
            .then((response) => {
                console.log(response)
                return response.json()
            })
            .then((data) => {
                console.log(data)
                setCharacters(data)
            })
            .catch((err) => {
                console.error("Error al obtener los datos", err)
            })
    }

    const idCharacters = (id) => {
        fetch(`https://akabab.github.io/starwars-api/api/id/${id}.json`, {
            method: "GET",

        })
            .then((response) => {
                console.log(response)
                return response.json()
            })
            .then((data) => {
                console.log(data)
                setProfile(data)
            })
    }

    const toogleFavorite = (characters) => {
        setFavorite((prev)=>{
            const exists = prev.find((fav)=> fav.id=== characters.id)
            if (exists) {
                return prev.filter((fav)=> fav.id!== characters.id)
            }
            else {
                return [...prev,characters]
            }
        })
    }

    useEffect(() => { 
        getCharacters()
        idCharacters()
    }, [])

    return (
        <CharactersContext.Provider value={{ characters, profile, idCharacters,favorite, toogleFavorite }}>
            {children}
        </CharactersContext.Provider>
    )
}

export default UserProvider
