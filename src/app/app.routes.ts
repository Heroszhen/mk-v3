import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Blog } from './components/blog/blog/blog';
import { Article } from './components/blog/article/article';
import { NotFound } from './components/not-found/not-found';
import { Login } from './components/login/login';
import { Video } from './components/actress/video/video';
import { Videos } from './components/actress/videos/videos';
import { Logup } from './components/logup/logup';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'connexion',
    component: Login,
  },
  {
    path: 'inscription',
    component: Logup,
  },
  {
    path: 'blog',
    component: Blog,
  },
  {
    path: 'blog/article/:id',
    component: Article,
  },
  {
    path: 'videos',
    component: Videos,
  },
  {
    path: 'video/:id',
    component: Video,
  },
  {
    path: '**',
    component: NotFound,
  },
];
