import React from "react";
import useFetch from "../hooks/useFetch";
import { URL_API, TMDB_HEADERS } from "../utils/constants";

import { Slider } from "antd";
import { Row, Col } from "antd";
import SliderMovies from "../components/SliderMovies";
import MovieList from "../components/MovieList";
import Footer from "../components/Footer";

export default function Home() {
  const nowMovies = useFetch(
    `${URL_API}/movie/now_playing?language=es-ES&page=1`,
    { headers: TMDB_HEADERS },
  );

  console.log("nowMovies", nowMovies);

  const popularMovies = useFetch(
    `${URL_API}/movie/popular?language=es-ES&page=1`,
    { headers: TMDB_HEADERS },
  );

  console.log("popularMovies", popularMovies);

  const topRatedMovies = useFetch(
    `${URL_API}/movie/top_rated?language=es-ES&page=1`,
    { headers: TMDB_HEADERS },
  );

  console.log("topRatedMovies", topRatedMovies);

  return (
    <>
      <SliderMovies movies={nowMovies} />
      <Row>
        <Col span={12}>
          <MovieList title="Películas Populares" movies={popularMovies} />
        </Col>
        <Col span={12}>
          <MovieList
            title="Top Mejores Películas Puntuadas"
            movies={topRatedMovies}
          />
        </Col>
      </Row>
      <Footer />
    </>
  );
}
