import React, { useState } from 'react'
import MovieCard from './MovieCard'
import { useEffect } from 'react'
import useFetch from '../../hooks/useFetch'

const index = ({ title, tabs }) => {
  const [activeTabId, setActiveTabId] = useState(tabs[0]?.id)
  const url = tabs.find((tab) => {
    return tab.id === activeTabId
  })?.url
  const { data } = useFetch({ url })
  console.log({ data })
  const mediaList = (data.results || []).slice(0, 12)

  return (
    <div className="bg-black px-8 py-10 text-[1.2vw] text-white">
      <div className="flex items-center gap-4">
        <p className="text-[2vw] font-bold">{title}</p>
        <ul className="flex items-center gap-2 rounded border">
          {tabs.map((tab) => {
            return (
              <button
                key={tab.id}
                className={`rounded px-2 py-1 ${tab.id === activeTabId ? 'bg-white text-black' : ''}`}
                onClick={() => {
                  return setActiveTabId(tab.id)
                }}
              >
                {tab.label}
              </button>
            )
          })}
        </ul>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-6 lg:gap-6">
        {mediaList.map((media) => {
          return (
            <MovieCard
              id={media.id}
              key={media.id}
              title={media.title || media.name}
              releaseDate={media.release_date || media.first_air_date}
              poster={media.poster_path}
              point={media.vote_average}
              mediaType={media.media_type || activeTabId}
            />
          )
        })}
      </div>
    </div>
  )
}

export default index
