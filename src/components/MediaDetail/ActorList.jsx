import React, { useState } from 'react'
import ActorCard from './ActorCard'

const ActorList = ({ mediaInfo }) => {
  const [showMore, setShowMore] = useState(false)
  const actorList = (mediaInfo.credits?.cast || []).map((actor) => {
    return {
      name: actor.name,
      id: actor.id,
      character: actor.character,
      profile: actor.profile_path,
    }
  })
  const visibleActorList = showMore ? actorList : actorList.slice(0, 4)
  return (
    <div className="">
      <p className="mb-4 text-[1.4vw] font-bold">Actor</p>
      <div className="grid grid-cols-3 gap-4 sm:grid-cols-4">
        {visibleActorList.map((actor) => {
          return <ActorCard actorInfo={actor} />
        })}
        {
          <button
            onClick={() => {
              setShowMore(!showMore)
            }}
          >
            {showMore ? 'Show less' : 'Show more'}
          </button>
        }
      </div>
    </div>
  )
}

export default ActorList
