import { groupBy } from 'lodash'
import CircularProgressBar from '../MediaList/CircularProgressBar'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlay } from '@fortawesome/free-solid-svg-icons'
import { useModalContext } from '../../context/ModalProvider'

const Banner = ({ mediaInfo }) => {
  const certification = (
    (mediaInfo.release_dates?.results || []).find(
      (result) => result.iso_3166_1 === 'US',
    )?.release_dates || []
  ).find((release_date) => release_date.certification)?.certification
  const point = mediaInfo?.vote_average
  const crews = (mediaInfo.credits?.crew || [])
    .filter((crew) => ['Director', 'Screenplay', 'Writer'].includes(crew.job))
    .map((crew) => {
      return { id: crew.id, job: crew.job, name: crew.name }
    })
  const groupedCrews = groupBy(crews, 'job')
  console.log({ crews, groupedCrews })
  const { setIsShowing, setContent } = useModalContext()
  const trailerVideoKey = (mediaInfo.videos?.results || []).find((video) => {
    return video.type === 'Trailer'
  })?.key
  console.log({ trailerVideoKey })
  return (
    <div className="relative aspect-video w-screen text-white shadow-md shadow-slate-800">
      <img
        className="absolute inset-0 object-cover brightness-[0.2]"
        src={`https://image.tmdb.org/t/p/original${mediaInfo.backdrop_path}`}
        alt=""
      />
      <div className="relative mx-auto flex max-w-screen-xl gap-[3vw] px-8 py-8 text-[2vw]">
        <div className="flex-1">
          <img
            src={`https://image.tmdb.org/t/p/original${mediaInfo.poster_path}`}
            alt=""
            width={216}
            height={324}
          />
        </div>
        <div className="flex-[2]">
          <p className="text-[3vw] font-bold">
            {mediaInfo.original_title || mediaInfo.original_name}
          </p>
          <div className="my-5 flex items-center gap-[3vw]">
            <span className="border px-1 py-2">{certification}</span>
            <p>{mediaInfo.release_date || mediaInfo.first_air_date}</p>
            <p>
              {(mediaInfo.genres || [])
                .map((genre) => {
                  return genre.name
                })
                .join(', ')}
            </p>
          </div>
          <div className="flex gap-[3vw] text-[3vw]">
            <div className="flex items-center gap-[1vw]">
              <CircularProgressBar
                percent={Math.round((point || 0) * 10)}
                strokeColor={
                  point >= 7 ? 'green' : point >= 5 ? 'orange' : 'red'
                }
              />
              <p className="text-[2vw]"> Rating</p>
            </div>

            <button
              className="text-[2vw]"
              onClick={() => {
                setIsShowing(true)
                setContent(
                  <iframe
                    src={`https://www.youtube.com/embed/${trailerVideoKey}`}
                    title="Trailer"
                    className="aspect-video w-[50vw]"
                  ></iframe>,
                )
              }}
            >
              <FontAwesomeIcon icon={faPlay}></FontAwesomeIcon>
              Trailer
            </button>
          </div>
          <div className="my-[3vw]">
            <p className="mb-[1.5vw] text-[1.5vw] font-bold">Overview</p>
            <p className="hidden text-[1.2vw] sm:block">{mediaInfo.overview}</p>
          </div>
          <div className="flex gap-[15vw]">
            {(Object.keys(groupedCrews) || []).map((job) => {
              return (
                <div className="text-[1.5vw]" key={job}>
                  <p className="font-bold">{job}</p>
                  <p>{groupedCrews[job].map((job) => job.name).join(', ')}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Banner
