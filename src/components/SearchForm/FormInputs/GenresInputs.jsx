import React, { useEffect } from 'react'
import useFetch from '../../../hooks/useFetch'
import { useWatch } from 'react-hook-form'

const GenresInputs = ({ control, onChange, value = [] }) => {
  const mediaType = useWatch({ name: 'mediaType', control })

  const { data: genreList } = useFetch(
    { url: `genre/${mediaType}/list` },
    { enabled: mediaType },
  )
  console.log({ genreList, mediaType, value })
  useEffect(() => {
    onChange([])
  }, [mediaType])
  return (
    <div className="flex flex-wrap gap-1">
      {(genreList.genres || []).map((genre) => {
        return (
          <p
            key={genre.id}
            className={`cursor-pointer rounded border px-2 py-1 ${value.includes(genre.id) ? 'bg-black text-white' : ''}`}
            onClick={() => {
              let newValue = [...value]
              if (value.includes(genre.id)) {
                newValue = newValue.filter((g) => {
                  return g !== genre.id
                })
              } else {
                newValue = [...value, genre.id]
              }

              return onChange(newValue)
            }}
          >
            {genre.name}
          </p>
        )
      })}
    </div>
  )
}

export default GenresInputs
