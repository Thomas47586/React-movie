import HomeTemplate from "./../pages/HomeTemplate";

import { Route, NavLink } from "react-router-dom";

import { lazy } from "react";

// Mỗi object đại diện cho 1 bộ template quản lý
const routes = [
  {
    path: "",
    element: lazy(() => import("./../pages/HomeTemplate")),
    // Danh sách trang con bên trong
    nested: [
      {
        path: "/",
        element: lazy(() => import("./../pages/HomeTemplate/Home")),
      },
      {
        path: "about",
        element: lazy(() => import("./../pages/HomeTemplate/About")),
      },
      {
        path: "list-movie",
        element: lazy(() => import("./../pages/HomeTemplate/ListMovie")),
      },
      {
        path: "hooks",
        element: lazy(() => import("./../pages/HomeTemplate/Hooks")),
      },
      {
        path: "detail-movie/:id",
        element: lazy(() => import("./../pages/HomeTemplate/DetailMovie")),
      },
    ],
  },
  {
    path: "admin",
    element: lazy(() => import("./../pages/AdminTemplate")),
    // Danh sách trang con bên trong
    nested: [
      {
        path: "dashboard",
        element: lazy(() => import("./../pages/AdminTemplate/Dashboard")),
      },
      {
        path: "add-user",
        element: lazy(() => import("./../pages/AdminTemplate/AddUser")),
      },
    ],
  },
  {
    path: "*",
    element: lazy(() => import("./../pages/PageNotFound")),
  },

  // Trang này là trang đăng nhập nên phải để ngoài và không cho hacker biết trong trang admin có gì
  {
    path: "auth",
    element: lazy(() => import("./../pages/AdminTemplate/Auth")),
  },
];

export const renderRoutes = () => {
  return routes.map((route) => {
    // Chia ra thành 2 nhóm có Nested và không
    if (route.nested) {
      return (
        <Route key={route.path} path={route.path} element={<route.element />}>
          {route.nested.map((nestRoute) => (
            <Route
              key={nestRoute.path}
              path={nestRoute.path}
              element={<nestRoute.element />}
            />
          ))}
        </Route>
      );
    } else {
      return <Route path={route.path} element={<route.element />} />;
    }
  });
};

export const renderNavbarHome = () => {};
