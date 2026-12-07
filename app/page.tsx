import Image from "next/image";
import {  getNowPlayingMovies } from "@/libs/tmdb";
import { BigLabel } from "@/components/big-dislay /bigLabel";
import { SmallDisplay } from "@/components/mainSort/smallDisplay";
import { SortHalls } from "@/components/mainSort/sort ";

export default async function Home() {
  const movies = await getNowPlayingMovies();

  console.log(movies);

  return (
    <div className="min-h-full flex flex-col   px-4 md:px-8   lg:px-20  p-5. m-auto w-full md:w-full lg:w-7xl relative">
      <BigLabel movies={movies} />
      <div>
        <SortHalls movies={movies} />
      </div>
    </div>
  );
}
