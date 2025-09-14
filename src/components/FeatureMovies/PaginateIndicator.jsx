const PaginateIndicator = (props) => {
  const { movies, activeMovieId, setActiveMovieId } = props;
  return (
    <div className="absolute bottom-[10%] right-8">
      <ul className="flex gap-3">
        {movies.map((movie) => {
          return (
            <li
              key={movie.id}
              className={`h-1 w-5 cursor-pointer ${movie.id === activeMovieId ? "bg-slate-100" : "bg-slate-600"}`}
              onClick={(e) => {
                setActiveMovieId(movie.id);
              }}
            ></li>
          );
        })}
      </ul>
    </div>
  );
};

export default PaginateIndicator;
