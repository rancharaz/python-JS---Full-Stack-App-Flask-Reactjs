import React, { Component } from "react";
import { Routes, Route } from "react-router-dom";

import { menuItems } from "../Menus/MenuItems";
import { Link } from "react-router-dom";
import HomePage from "./../../components/Pages/HomePage";

const AppRouter = () => {
  return (
    <>
      <Routes>
        {menuItems.map((item) => {
          const Component = item.component;

          return (
            <Route key={item.href} path={item.href} element={<Component />} />
          );
        })}
      </Routes>
    </>
  );
};

export default AppRouter;
