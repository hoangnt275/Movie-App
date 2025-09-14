import React from 'react'
import CircularProgressBar from './CircularProgressBar'
import { Link } from 'react-router-dom'
const MovieCard = ({ title, point, poster, releaseDate, mediaType, id }) => {
  return (
    <Link to={mediaType === 'tv' ? `/tv/${id}}` : `/movie/${id}`}>
      <div className="relative rounded-lg border border-gray-600">
        {mediaType === 'tv' && (
          <p className="absolute right-1 top-1 rounded bg-black px-2 py-1 text-sm font-bold shadow-md">
            TV Show
          </p>
        )}
        <img
          className="rounded-lg"
          src={
            poster ? `https://image.tmdb.org/t/p/w500${poster}` : '/NoImage.svg'
          }
          alt=""
          width={200}
          height={300}
        />

        <div className="relative -top-[1.5vw] px-4">
          <CircularProgressBar
            percent={Math.round(point * 10)}
            strokeColor={point >= 7 ? 'green' : point >= 5 ? 'orange' : 'red'}
          />
          <p className="mt-2 font-bold">{title}</p>
          <p className="text-gray-300">{releaseDate}</p>
        </div>
      </div>
    </Link>
  )
}

export default MovieCard
