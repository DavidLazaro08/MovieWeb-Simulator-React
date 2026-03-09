import React from "react";
import { Layout } from "antd";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MenuTOp from "./components/MenuTop";

// Pages
import Home from "./pages/home";
import Movie from "./pages/movie";
import NowMovies from "./pages/now-movies";
import Popular from "./pages/popular";
import Search from "./pages/search";
import Error404 from "./pages/error404";

export default function App() {
  const { Header, Content } = Layout;

  return (
    <Layout>
      <Router>
        <Header>
          <MenuTOp />
        </Header>
        <Content>
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Ejemplos típicos, ajusta según tu curso */}
            <Route path="/new-movies" element={<NowMovies />} />
            <Route path="/popular" element={<Popular />} />
            <Route path="/search" element={<Search />} />
            <Route path="/movie/:id" element={<Movie />} />
            {/* 404 al final */}
            <Route path="*" element={<Error404 />} />
          </Routes>
        </Content>
      </Router>
    </Layout>
  );
}
