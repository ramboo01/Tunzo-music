import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';
import ProtectedRoute from './ProtectedRoute';

import Home from '../pages/Home/Home';
import Browse from '../pages/Browse/Browse';
import Search from '../pages/Search/Search';
import Artist from '../pages/Artist/Artist';
import Album from '../pages/Album/Album';
import Playlist from '../pages/Playlist/Playlist';
import Favorites from '../pages/Favorites/Favorites';
import Login from '../pages/Login/Login';
import Signup from '../pages/Signup/Signup';
import Profile from '../pages/Profile/Profile';
import Settings from '../pages/Settings/Settings';
import NotFound from '../pages/NotFound/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      {/* Main Streaming App Shell */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/search" element={<Search />} />
        <Route path="/artist/:id" element={<Artist />} />
        <Route path="/album/:id" element={<Album />} />

        {/* Private / User Routes guarded by ProtectedRoute */}
        <Route element={<ProtectedRoute />}>
          <Route path="/playlist" element={<Playlist />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Route>

      {/* Wildcard Match NotFound */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
