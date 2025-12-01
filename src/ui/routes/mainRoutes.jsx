/* eslint-disable no-unused-vars */

import { mainRoutes } from "./mainRouteData";
import { MainLayout } from "../layout";
import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";



export const MainRoutes = () => {
    return (
      <Routes>
        {mainRoutes.map(({ path, element: Element }, index) => (
          <Route
            key={index}
            path={path}
            element={
              <Suspense>
                <MainLayout>
                  <Element />
                </MainLayout>
              </Suspense>
            }
          />
        ))}
      </Routes>
    );
  };
  