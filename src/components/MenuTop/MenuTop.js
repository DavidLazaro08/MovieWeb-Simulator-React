import React from "react";
import { Link } from "react-router-dom";
import { Menu } from "antd";
import { ReactComponent as Logo } from "../../assets/img/logo.svg";

import "./MenuTop.scss";

export default function MenuTop() {
  const items = [
    {
      key: "1",
      label: <Link to="/">Home</Link>,
    },
    {
      key: "2",
      label: <Link to="/new-movies">Ultimos lanzamientos</Link>,
    },
    {
      key: "3",
      label: <Link to="/popular">Populares</Link>,
    },
    {
      key: "4",
      label: <Link to="/search">Buscador</Link>,
    },
  ];

  return (
    <div className="menu-top">
      <div className="menu-top__logo">
        <Logo />
      </div>

      <Menu
        className="menu-top__menu"
        theme="dark"
        mode="horizontal"
        defaultSelectedKeys={["1"]}
        items={items}
      />
    </div>
  );
}
