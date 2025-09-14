import { useParams } from 'react-router-dom'

import Loading from '../components/Loading'
import Banner from '../components/MediaDetail/Banner'
import ActorList from '../components/MediaDetail/ActorList'
import RelatedMediaList from '../components/MediaDetail/RelatedMediaList'
import useFetch from '../hooks/useFetch'

const MovieDetail = () => {
  const { id } = useParams()

  const { data: movieInfo, isLoading } = useFetch({
    url: `/movie/${id}?append_to_response=release_dates,credits,recommendations,videos`,
  })

  const relatedMediaList = movieInfo.recommendations?.results || []
  console.log({ movieInfo, relatedMediaList })
  if (isLoading) {
    return <Loading />
  }
  return (
    <div>
      <Banner mediaInfo={movieInfo} />
      <div>
        <div className="flex gap-4 bg-black p-8 text-[1.2vw] text-white">
          <div className="flex-[2]">
            <ActorList mediaInfo={movieInfo} />
          </div>

          <p className="flex-1">Information</p>
        </div>
        <RelatedMediaList mediaInfo={relatedMediaList} />
      </div>
    </div>
  )
}

export default MovieDetail
