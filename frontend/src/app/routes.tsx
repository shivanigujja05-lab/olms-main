import { createBrowserRouter } from 'react-router';
import { MainLayout } from './components/layout/MainLayout';
import Home from './pages/Home';
import Templates from './pages/Templates';
import Editor from './pages/Editor';
import Account from './pages/Account';
import Help from './pages/Help';
import Signup from './pages/Signup';
import Login from './pages/Login';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainLayout,
    children: [
      { index: true, Component: Home },
      { path: 'templates', Component: Templates },
      { path: 'account', Component: Account },
      { path: 'help', Component: Help },
      {
        path: '/login',
        Component: Login,
      },
      {
        path: '/signup',
        Component: Signup,
      },
    ],
  },
  {
    path: '/editor/:templateId',
    Component: Editor,
  },
]);
