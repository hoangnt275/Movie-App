import React, { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import FormField from './FormField'
import MediaTypeInput from './FormInputs/MediaTypeInput'
import GenresInputs from './FormInputs/GenresInputs'
import RatingInput from './FormInputs/RatingInput'
import { useSearchParams } from 'react-router-dom'

const SearchForm = ({ setSearchFormValue }) => {
  const [searchParams] = useSearchParams()
  const mediaType = searchParams.get('mediaType')
  console.log({ mediaType })
  const { handleSubmit, control, watch } = useForm({
    defaultValues: {
      mediaType: ['tv', 'movie'].includes(mediaType) ? mediaType : 'movie',
      genres: [],
      rating: 'All',
    },
  })
  const onSubmit = (data) => {
    console.log({ formData: data })
  }
  const formValue = watch()
  useEffect(() => {
    setSearchFormValue(formValue)
  }, [JSON.stringify(formValue)])
  return (
    <div className="rounded-xl border p-4 shadow-lg">
      <form onSubmit={handleSubmit(onSubmit)}>
        <FormField
          label="Media Type"
          name="mediaType"
          Component={MediaTypeInput}
          control={control}
        />
        <FormField
          label="Genres"
          name="genres"
          Component={GenresInputs}
          control={control}
        />
        <FormField
          label="Rating "
          name="rating"
          Component={RatingInput}
          control={control}
        />
      </form>
    </div>
  )
}

export default SearchForm
