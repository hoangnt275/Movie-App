import { faPlay } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { useModalContext } from '../../context/ModalProvider'
import { Link } from 'react-router-dom'
const Movie = (props) => {
  const { backdrop_path, title, overview, release_date, trailerVideoKey, id } =
    props.data
  const { setIsShowing, setContent } = useModalContext()
  console.log({ props })
  return (
    <div>
      <img
        src={`https://image.tmdb.org/t/p/original${backdrop_path}`}
        alt=""
        className="aspect-video w-screen brightness-50"
      />

      <div className="absolute bottom-[10%] left-8 w-1/3 text-white sm:w-1/2">
        <p className="mb-2 text-[4vw] font-bold">{title}</p>
        <div>
          <p className="mb-2 inline-block border border-gray-500 text-gray-500">
            PG-13
          </p>
          <p className="text-[1.2vw]">{release_date}</p>
          <div className="mt-3">
            <p className="text-[2vw] font-bold">Over view</p>
            <p className="hidden text-[2vw] sm:block">{overview}</p>
          </div>
          <div className="mt-2 flex gap-3">
            <button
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
              className="h-7 w-16 rounded bg-white px-2 py-0.5 text-[10px] text-gray-700"
            >
              <FontAwesomeIcon icon={faPlay} /> Trailer
            </button>
            <Link to={`movie/${id}`}>
              <button className="h-7 w-16 rounded bg-white/50 px-2 py-0.5 text-[10px] text-white">
                Thông tin
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Movie
