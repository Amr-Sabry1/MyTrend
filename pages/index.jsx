import Item from "@/component/Item";
import Loading from "@/component/Loading";
import Carousel from "@/component/carousel";
import Carouseltv from "@/component/carouseltv";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [tv, setTv] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function getTrending(type) {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/${type}/popular?api_key=7c9289e094fd00ffc1fa0413b31d4795`
      );
      const data = await res.json();
      return data.results || [];
    } catch (error) {
      console.log(error);
      return [];
    }
  }

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);

      const moviesData = await getTrending("movie");
      const tvData = await getTrending("tv");

      setMovies(moviesData);
      setTv(tvData);

      setIsLoading(false);
    }

    fetchData();
  }, []);

  return (
    <div className="container my-5 mt-4 py-5">

      {isLoading && <Loading />}

      {!isLoading && (
        <>
          {/* HERO SECTION */}
          <div className="position-relative">
            <img
              src="https://m.media-amazon.com/images/I/81nZu7RnPzL.jpg"
              className="mainimg"
              alt="hero"
            />

            <div className="captionmainImg">
              <h1>Welcome.</h1>
              <h3>
                Millions of movies, TV shows and people to discover.
              </h3>
              <h3>Explore now.</h3>

              <div className="d-flex mt-3">

                <a className="playstore-button me-2" href="#">
                  <span className="texts">
                    <span className="text-1">GET IT ON</span>
                    <span className="text-2">Google Play</span>
                  </span>
                </a>

                <a
                  className="playstore-button callusbtn"
                  href="https://amr-sabry1.github.io/MyPortfolio/"
                  target="_blank"
                >
                  <span className="texts">
                    <span className="text-1">Call Us</span>
                    <span className="text-2">Amr Sabry</span>
                  </span>
                </a>

              </div>
            </div>
          </div>

          {/* TRENDING MOVIES */}
          <div className="populer rounded-4 mt-5">
            <button className="rounded-4 btn ms-2 text-white my-1 bg-danger">
              Trending Movies
            </button>
          </div>

          <Carousel />

          <div className="pb-3 populer rounded-4 mt-5">
            <div className="ps-5">
              <span className="bg-danger p-2 rounded-4">
                Popular Movies
              </span>
            </div>
          </div>

          <div className="row g-3">
            {movies.slice(0, 6).map((movie) => (
              <Item key={movie.id} data={movie} type={"movies"} />
            ))}
          </div>

          <Link href="/movies" className="text-decoration-none">
            <div className="d-flex justify-content-center mt-4">
              <button className="button-mainItem more rounded-5">
                Show More
              </button>
            </div>
          </Link>

          {/* TRENDING TV */}
          <div className="populer rounded-4 mt-5">
            <button className="rounded-4 btn ms-2 text-white my-1 bg-danger">
              Trending TV Shows
            </button>
          </div>

          <Carouseltv />

          <div className="pb-3 populer rounded-4 mt-5">
            <div className="ps-5">
              <span className="bg-danger p-2 rounded-4">
                Popular TV Shows
              </span>
            </div>
          </div>

          <div className="row g-4 mt-5">
            {tv.slice(0, 6).map((show) => (
              <Item key={show.id} data={show} type={"tv"} />
            ))}
          </div>

          <Link href="/tv" className="text-decoration-none">
            <div className="d-flex justify-content-center mt-4">
              <button className="button-mainItem more rounded-5">
                Show More
              </button>
            </div>
          </Link>

        </>
      )}
    </div>
  );
}