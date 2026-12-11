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

export const instant = false;

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const movies = await getNowPlayingMovies();
  const movie = movies.find((item) => String(item.id) === id);

  if (!movie) {
    notFound();
  }

  const movieDetail = await fetch(
    `https://api.themoviedb.org/3/movie/${id}?api_key=${process.env.TMDB_API_KEY}&append_to_response=videos,credits`,
    { next: { revalidate: 3600 } },
  ).then((res) => res.json());

  if (!movieDetail) {
    notFound();
  }

  const backdropUrl = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : undefined;
  const backSmalldropUrl = movie?.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : undefined;

  return (
    <div>
      <div className="relative mb-10 flex min-h-125 flex-col md:h-125">
        <div
          className="absolute inset-x-0 top-0 h-125 w-full bg-cover bg-center"
          style={{
            backgroundImage: backdropUrl
              ? `linear-gradient(rgba(0, 0, 0, 0.55), rgba(0, 0, 0, 0.55)), url("${backdropUrl}")`
              : "linear-gradient(to bottom right, #1f2937, #000000)",
          }}
        />
        <div className="relative mx-auto w-full px-4 py-5 md:px-8 lg:max-w-7xl lg:px-20">
          <Link
            href="/"
            className="absolute top-3 z-20 flex items-center gap-1 text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to movies
          </Link>
          <div className="relative z-20 flex flex-col gap-5 pt-24 text-white sm:flex-row md:pt-30 md:gap-10">
            <div
              className="mx-auto h-66 w-44 shrink-0 rounded-[10px] bg-cover bg-center sm:mx-0 hidden lg:block"
              style={{
                backgroundImage: backSmalldropUrl
                  ? `url("${backSmalldropUrl}")`
                  : undefined,
              }}
            />
            <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
              <div className="h-7 w-fit flex items-center justify-center border border-[#525252] rounded-full px-3 bg-black text-white font-semibold">
                Hall {movie?.hall}
              </div>
              <div className="wrap-break-word text-3xl font-black sm:text-[40px] md:text-[50px] md:max-w-2xl">
                {movie.title}
              </div>
              <div className="flex flex-wrap items-center gap-x-1">
                <div className="flex text-white items-center gap-1">
                  <Star className="h-4 text-white" />
                  {movie.vote_average.toFixed(1)}
                  <span className="mx-1 text-[#D4D4D8]">|</span>
                </div>
                <div>{movieDetail.runtime} min</div>
                <span className="mx-1 text-[#D4D4D8]">|</span>
                <div className="text-[#D4D4D8]">
                  {movie.genre_ids
                    ?.map((id) => GENRES[id])
                    .filter(Boolean)
                    .join(" • ")}
                </div>
              </div>
              <div className="wrap-break-word text-sm leading-relaxed sm:text-base md:max-w-2xl">
                {movie.overview}
              </div>

              <div className="text-[#9F9FA9] text-sm">
                <span className="font-semibold text-white text-[14px]">
                  Starring
                </span>{" "}
                {movieDetail.credits?.cast
                  ?.slice(0, 3)
                  ?.map((actor: any) => actor.name)
                  .join(", ")}
              </div>
              {movieDetail.videos?.results?.[0]?.key && (
                <Popover>
                  <PopoverTrigger
                    render={
                      <button className="flex items-center justify-center gap-1 rounded-md border border-[#525252] w-32 h-8 text-white">
                        <Calendar className="h-4" /> Watch trailer
                      </button>
                    }
                  />
                  <PopoverContent className="w-[calc(100vw-2rem)] max-w-200">
                    <div className="w-full">
                      <iframe
                        className="aspect-video w-full rounded-lg"
                        src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(movieDetail.videos.results[0].key)}?autoplay=1&mute=1`}
                        title={`${movie.title} trailer`}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  </PopoverContent>
                </Popover>
              )}
            </div>
          </div>
        </div>
      </div>
      <Booking movie={movie} />
    </div>
  );
};

export default page;
