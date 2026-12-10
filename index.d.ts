
  type Hall = {
    rows: number;
    columns: number;
    aislesAfter: number[];
    removed: string[];
    vipRows: string[];
  };

  type Movie = {
    original_language: string;
    id: number;
    genre_ids: number[];
    backdrop_path: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path: string;
    release_date: string;
    softcore: boolean;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: boolean;
    time: string;
    hall: string;
  };


