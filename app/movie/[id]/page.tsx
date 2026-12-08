import Link from "next/link";
import { notFound } from "next/navigation";
import { GENRES, getNowPlayingMovies } from "@/libs/tmdb";
import { ArrowLeft, Calendar, Star } from "lucide-react";


import { Booking } from "./booking";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const movies = await getNowPlayingMovies();
  const movie = movies.find((item) => String(item.id) === id);

  if (!movie) {
    notFound();
  }

  console.log(movie);
  const movieDetail = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.TMDB_API_KEY}&append_to_response=videos,credits`,
    { next: { revalidate: 3600 } },
  ).then((res) => res.json());

  if (!movieDetail) {
    notFound();
  }

  console.log(movieDetail);

  const backdropUrl = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : undefined;
  const backSmalldropUrl = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : undefined;

  return (
    <div>
      <div className="relative mb-10 min-w-screen flex flex-col h-120  ">
        <div
          className="absolute h-125 w-full mx-auto bg-cover bg-center"
          style={{
            backgroundImage: backdropUrl
              ? `linear-gradient(rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url("${backdropUrl}")`
              : "linear-gradient(to bottom right, #1f2937, #000000)",
          }}
        />
        <div className="w-full  px-4 md:px-8   lg:px-20  p-5. mx-auto  md:w-full lg:w-7xl">
          <Link href="/" className=" absolute top-3  z-20 flex text-white">
            <ArrowLeft /> Back to movies
          </Link>
          <div className="absolute top-30 gap-10 z-20 flex flex-row w-full  px-4 md:px-8   lg:px-20  p-5. mx-auto  md:w-full lg:w-7xl text-white">
            <div
              className="flex items-end mt-10 rounded-[10px] h-66 w-44 bg-cover bg-center p-16"
              style={{
                backgroundImage: backSmalldropUrl
                  ? `url("${backSmalldropUrl}")`
                  : undefined,
              }}
            ></div>
            <div className="flex  gap-5 flex-col">
              <div className="h-7 w-fit flex items-center justify-center border  border-[#525252] rounded-full px-3 bg-black text-white font-semibold">
                Hall {movie?.hall}
              </div>
              <div className=" text-white text-[50px] font-black w-2xl ">
                {movie?.title}{" "}
              </div>
              <div className="flex flex-row">
                <div className="flex text-white items-center gap-1 ">
                  <span>
                    <Star className=" text-white h-4" />
                  </span>
                  {movies[0].vote_average.toFixed(1)}{" "}
                  <span className="mx-1 text-[#D4D4D8]">|</span>
                </div>
                <div>{movieDetail.runtime} min</div>
                <span className="mx-1  text-[#D4D4D8]">|</span>
                <div className="text-[#D4D4D8]">
                  {movie?.genre_ids?.map((id) => GENRES[id]).join(" • ")}
                </div>
              </div>
              <div className="w-2xl">{movie?.overview}</div>

              <div className="text-[#9F9FA9] text-sm">
                <span className="font-semibold text-white text-[14px]">
                  Starring
                </span>{" "}
                {movieDetail.credits?.cast
                  ?.slice(0, 3)
                  ?.map((actor: any) => actor.name)
                  .join(", ")}
              </div>
              <Popover>
                <PopoverTrigger
                  render={
                    <button className=" flex items-center justify-center rounded-md border border-[#525252] w-32 h-8 text-white">
                      <Calendar className="h-4" /> Watch trailer
                    </button>
                  }
                />
                <PopoverContent className="w-fit">
                  <div className="w-200 "><iframe
          className="aspect-video w-full rounded-lg"
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(movieDetail.videos?.results?.[0]?.key)}?autoplay=1&mute=1`}
          title={`${movie?.title} trailer`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        /></div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
        <div></div>
      </div>
      <Booking movie={movie} />
    </div>
  );
};

export default page;
