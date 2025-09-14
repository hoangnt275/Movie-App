import React from 'react'

const ActorCard = ({ actorInfo }) => {
  return (
    <div className="rounded border border-slate-300 shadow-md">
      <img
        className="w-full rounded"
        src={
          actorInfo.profile
            ? `https://image.tmdb.org/t/p/w500${actorInfo.profile}`
            : '/NoImage.svg'
        }
        alt=""
        width={93}
        height={140}
      />
      <div className="p-2">
        <p className="font-bold">{actorInfo.name}</p>
        <p>{actorInfo.character}</p>
      </div>
    </div>
  )
}

export default ActorCard
