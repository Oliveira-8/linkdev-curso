import { createBrowserRouter } from 'react-router'

import { Home } from './pages/home';
import { Admin } from './pages/admin';
import { Login } from './pages/login';
import { Network } from './pages/network/index';
import { ErroPages } from './pages/erro'

import { Private } from './routes/Private'

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home/>
  },
  {
    path: "/admin",
    element: <Private><Admin/></Private>,
  },
  {
    path: "/login",
    element: <Login/>,
  },
  {
    path: "/admin/social",
    element: <Private><Network/></Private>
  },
  {
    path: "*",
    element: <ErroPages/>
  }
])

export {router};
