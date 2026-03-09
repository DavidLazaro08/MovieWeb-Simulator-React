import React, { useState } from "react";
import { Row, Col } from "antd";
import { URL_API, TMDB_HEADERS } from "../utils/constants";
import useFetch from "../hooks/useFetch";
import Loading from "../components/Loading";
import MovieCatalog from "../components/MovieCatalog";
import Pagination from "../components/Pagination";
import Footer from "../components/Footer";

export default function NowMovies() {
  const [page, setPage] = useState(1);
  const movieList = useFetch(
    `${URL_API}/movie/now_playing?language=es-ES&page=${page}`,
    { headers: TMDB_HEADERS },
  );

  const onChangePage = (newPage) => setPage(newPage);

  return (
    <Row>
      <Col span={24} style={{ textAlign: "center", marginTop: 25 }}>
        <h1 style={{ fontSize: 35, fontWeight: "bold" }}>
          Ultimos lanzamientos
        </h1>
      </Col>
      {movieList.result ? (
        <>
          <Col span={24}>
            <MovieCatalog movies={movieList.result} />
          </Col>
          <Col span={24}>
            <Pagination
              currentPage={movieList.result.page}
              totalItems={movieList.result.total_results}
              onChangePage={onChangePage}
            />
          </Col>
        </>
      ) : (
        <Col span={24}>
          <Loading />
        </Col>
      )}
      <Col span={24}>
        <Footer />
      </Col>
    </Row>
  );
}
