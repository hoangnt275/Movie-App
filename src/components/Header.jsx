import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className="flex h-14 items-center justify-between bg-slate-950 px-8 text-white lg:h-20">
      <div className="flex items-center gap-6 lg:gap-8">
        <Link to="/">
          <img src="./netflix.png" alt="" className="w-16 sm:w-28" />
        </Link>

        <Link to="/search?mediaType=movie" className="lg:text-xl">
          Phim
        </Link>
        <Link to="/search?mediaType=tv" className="lg:text-xl">
          Truyền Hình
        </Link>
      </div>

      <Link to="/search" className="cursor-pointer">
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </Link>
    </header>
  )
}

export default Header
