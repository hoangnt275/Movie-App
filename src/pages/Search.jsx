import { useState } from 'react'
import SearchForm from '../components/SearchForm/SearchForm'
import useFetch from '../hooks/useFetch'
import RelatedMediaList from '../components/MediaDetail/RelatedMediaList'
import { useSearchParams } from 'react-router-dom'

const Search = () => {
  const [searchFormValue, setSearchFormValue] = useState({
    mediaType: 'movie',
    genres: [],
    rating: 'All',
  })
  const [minRating, maxRating] =
    searchFormValue.rating === 'All'
      ? [0, 100]
      : searchFormValue.rating.split(' - ')

  const { data } = useFetch({
    url: `discover/${searchFormValue.mediaType}?with_genres=${searchFormValue.genres.join(',')}&vote_average.gte=${minRating / 10}&vote_average.lte=${maxRating / 10}`,
  })

  return (
    <div className="mx-8">
      <p className="text-2xl font-bold">Search</p>
      <div className="flex">
        <div className="flex-1">
          <SearchForm setSearchFormValue={setSearchFormValue} />
        </div>
        <div className="flex-[3]">
          <RelatedMediaList mediaInfo={data.results || []} />
        </div>
      </div>
    </div>
  )
}

export default Search
