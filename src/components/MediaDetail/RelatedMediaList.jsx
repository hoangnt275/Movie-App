import React from 'react'
import MovieCard from '../MediaList/MovieCard'

const RelatedMediaList = ({ mediaInfo }) => {
  console.log(mediaInfo)
  return (
    <div className="bg-black px-8 py-10 text-[1.2vw] text-white">
      <p className="mb-4 text-[1.4vw] font-bold">More like this</p>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6 lg:gap-6">
        {mediaInfo.map((movie) => {
          return (
            <div key={movie.id}>
              <MovieCard
                title={movie.title || movie.original_name}
                point={movie.vote_average}
                poster={movie.poster_path}
                releaseDate={movie.release_date || movie.first_air_date}
                mediaType={movie.media_type}
                id={movie.id}
                key={movie.id}
              />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default RelatedMediaList
