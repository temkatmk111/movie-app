import Image from "next/image";
import { requestMovieData,getNowPlayingMovies } from "@/libs/tmdb";
import {BigLabel} from "@/components/big-dislay /bigLabel"
import { SmallDisplay } from "@/components/mainSort/smallDisplay";

export default async function Home() {

    const movies = await getNowPlayingMovies()
 console.log(movies);
 
  
  
  return (
    <div  >
    <BigLabel movies={movies} />
    <div className="grid grid-cols-5 gap-5"><SmallDisplay  movies={movies}/></div>
    </div>
  );
}
