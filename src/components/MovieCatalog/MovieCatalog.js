import React from "react";
import { Row, Col, Card } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

import "./MovieCatalog.scss";

export default function MovieCatalog(props) {
  const {
    movies: { results },
  } = props;

  const moviesWithPoster = results.filter((movie) => movie.poster_path);

  return (
    <Row gutter={[24, 32]} justify="center" className="movie-catalog">
      {moviesWithPoster.map((movie) => (
        <Col
          key={movie.id}
          xs={24}
          sm={12}
          md={8}
          lg={6}
          xl={4}
          className="movie-catalog__item"
        >
          <MovieCard movie={movie} />
        </Col>
      ))}
    </Row>
  );
}

function MovieCard(props) {
  const {
    movie: { id, title, poster_path },
  } = props;

  const { Meta } = Card;
  const posterPath = `https://image.tmdb.org/t/p/w500${poster_path}`;

  return (
    <Link to={`/movie/${id}`} className="movie-catalog__link">
      <Card
        hoverable
        cover={<img alt={title} src={posterPath} />}
        actions={[<EyeOutlined key="eye" />]}
      >
        <Meta title={title} />
      </Card>
    </Link>
  );
}
