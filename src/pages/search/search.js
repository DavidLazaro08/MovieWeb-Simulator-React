import React, { useState, useEffect } from "react";
import { Row, Col, Input } from "antd";
import { useLocation, useNavigate } from "react-router-dom";
import queryString from "query-string";
import MovieCatalog from "../../components/MovieCatalog";
import Footer from "../../components/Footer";
import { URL_API, TMDB_HEADERS } from "../../utils/constants";

import "./search.scss";

export default function Search() {
  const location = useLocation();
  const navigate = useNavigate();

  const [movieList, setMovieList] = useState([]);
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    (async () => {
      const params = queryString.parse(location.search);
      const { s } = params;

      if (!s) {
        setSearchValue("");
        setMovieList([]);
        return;
      }

      const response = await fetch(
        `${URL_API}/search/movie?language=es-ES&query=${s}&page=1`,
        {
          headers: TMDB_HEADERS,
        },
      );

      const movies = await response.json();

      setSearchValue(s);
      setMovieList(movies);
    })();
  }, [location.search]);

  const onChangeSearch = (e) => {
    const value = e.target.value;

    const urlParams = queryString.parse(location.search);
    urlParams.s = value;

    navigate(`?${queryString.stringify(urlParams)}`);
    setSearchValue(value);
  };

  return (
    <Row>
      <Col span={12} offset={6} className="search">
        <h1>Busca tu película</h1>
        <Input value={searchValue} onChange={onChangeSearch} />
      </Col>

      {movieList.results && (
        <Col span={24} className="search__results">
          <MovieCatalog movies={movieList} />
        </Col>
      )}

      {
        <Col span={24}>
          <Footer />
        </Col>
      }
    </Row>
  );

  /* <Col span={24}>
        <Footer />
      </Col> */
}
