import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ForgotPassword from './pages/ForgotPassword';
import Home from './pages/Home';
import Login from './pages/Login';
import PostCreate from './pages/PostCreate';
import PostEdit from './pages/PostEdit';
import PostList from './pages/PostList';
import PostShow from './pages/PostShow';
import Profile from './pages/Profile';
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import TrashedPosts from './pages/TrashedPosts';
import Welcome, { GuestOnly, RequireAuth } from './pages/Welcome';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Welcome />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route element={<GuestOnly />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>
        <Route element={<RequireAuth />}>
          <Route path="/home" element={<Home />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/posts" element={<PostList />} />
          <Route path="/posts/new" element={<PostCreate />} />
          <Route path="/posts/trashed" element={<TrashedPosts />} />
          <Route path="/posts/:slug" element={<PostShow />} />
          <Route path="/posts/:slug/edit" element={<PostEdit />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
