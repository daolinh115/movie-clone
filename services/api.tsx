export const TMDB_CONFIG = {
    BASE_URL: 'https://api.themoviedb.org/3',
    API_KEY: process.env.EXPO_PUBLIC_MOVIE_API_KEY,
    header: {
        accept: 'application/json',
        Authorization: `Bearer ${process.env.EXPO_PUBLIC_MOVIE_API_KEY}`
    }
}

export const fetchMovie = async({query}:{query:string})=>{
    if(!TMDB_CONFIG.API_KEY||TMDB_CONFIG.API_KEY.length===0){
        throw new Error('TMDB API KEY is missing')
    }

    if(!query||query.trim().length===0){
        return []
    }

    const endpoint = query
        ?`${TMDB_CONFIG.BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        :`${TMDB_CONFIG.BASE_URL}/discovery/movie?sort_by=popularity.desc`
    
    try{
        const response = await fetch(endpoint, {
            method:'GET',
            headers:TMDB_CONFIG.header
        })
        if(!response.ok){
            throw new Error(`fail to fetch movie: ${response.statusText} (Status: ${response.status})`)
        }
        const data = await response.json()
        if(!Array.isArray(data.results)){
            throw new Error('Invalid data structure received from the API')
        }
        return data.results

    }catch(error){
        if(error instanceof Error){
            throw new Error(`Movie data fetch failed: ${error.message}`)
        }
        throw new Error('An unknown error occured while fetching movie data')
    }
}