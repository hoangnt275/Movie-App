import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useEffect } from 'react'
import Loading from '../components/Loading'
import Banner from '../components/MediaDetail/Banner'
import ActorList from '../components/MediaDetail/ActorList'
import RelatedMediaList from '../components/MediaDetail/RelatedMediaList'

const TvShowDetail = () => {
  const { id } = useParams()
  const [tvShowInfo, setTvShowInfo] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setIsLoading(true)
    fetch(
      `https://api.themoviedb.org/3/tv/${id}?append_to_response=release_dates,credits,recommendations`,
      {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization:
            'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4NzQ5YjVkZWE1NDYxY2QyZjcxNzhkZjQ5NmZlZmZiZiIsIm5iZiI6MTc1NDkxOTA5Mi43NDg5OTk4LCJzdWIiOiI2ODk5ZjBiNDc3M2YwMWMyMzQ1ZDE1MWYiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.pjj7gTqek7z3hwNWP0ZO_S4s2jAO3nhczrCaqGDZHPM',
        },
      },
    )
      .then(async (res) => {
        const data = await res.json()

        setTvShowInfo(data)
      })
      .catch((err) => {
        console.error(err)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [id])
  console.log(tvShowInfo)

  if (isLoading) {
    return <Loading />
  }
  return (
    <div>
      <Banner mediaInfo={tvShowInfo} />
      <div>
        <div className="flex gap-4 bg-black p-8 text-[1.2vw] text-white">
          <div className="flex-[2]">
            <ActorList mediaInfo={tvShowInfo} />
          </div>

          <p className="flex-1">Information</p>
        </div>
        <RelatedMediaList mediaInfo={tvShowInfo} />
      </div>
    </div>
  )
}

export default TvShowDetail
