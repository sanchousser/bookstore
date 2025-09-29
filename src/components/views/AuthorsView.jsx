import { useEffect, useState } from "react"
import { fetchAuthors } from "services/bookshelf-api";

export const AuthorsView = () => {

    const [authors, setAuthors] = useState([]);

    useEffect(() => {
        const loadAuthors = async () => {
            const data = await fetchAuthors()
            setAuthors(data)
        }
        loadAuthors();
    }, [])



    return <ul>
        {authors.map(author => {
            return (<li key={author.id}>
                <p>Name: {author.name}</p>
                <p>Birth year: {author.birthYear}</p>
                <p>Country: {author.country}</p>
                <p>Biography: {author.biography}</p>


            </li>)
        })}
    </ul>
}

export default AuthorsView