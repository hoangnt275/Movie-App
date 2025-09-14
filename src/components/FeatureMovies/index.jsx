import Movie from './Movie'
import PaginateIndicator from './PaginateIndicator'
import Loading from '../Loading'
import { useEffect, useState } from 'react'
import useFetch from '../../hooks/useFetch'

const index = () => {
  const [activeMovieId, setActiveMovieId] = useState()
  const { data: popularMovieList, isLoading } = useFetch({
    url: 'movie/popular',
  })
  const { data: trailer } = useFetch(
    { url: `movie/${activeMovieId}/videos` },
    { enabled: !!activeMovieId },
  )
  console.log({ trailer })
  const movies = popularMovieList?.results?.slice(0, 4) || []
  console.log({ movies })
  useEffect(() => {
    if (movies[0]?.id) {
      setActiveMovieId(movies[0].id)
    }
  }, [JSON.stringify(movies)])
  if (isLoading) {
    return <Loading />
  }
  return (
    <div className="relative">
      {movies
        .filter((movie) => {
          return movie.id === activeMovieId
        })
        .map((movie) => {
          return (
            <Movie
              key={movie.id}
              data={movie}
              trailerVideoKey={
                (trailer?.results || []).find(
                  (video) =>
                    video.type === 'Trailer' && video.site === 'YouTube',
                )?.key
              }
            />
          )
        })}

      <PaginateIndicator
        movies={movies}
        activeMovieId={activeMovieId}
        setActiveMovieId={setActiveMovieId}
      />
    </div>
  )
}

export default index
