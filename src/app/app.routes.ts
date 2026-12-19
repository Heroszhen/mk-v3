import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Blog } from './components/blog/blog/blog';
import { Article } from './components/blog/article/article';
import { NotFound } from './components/not-found/not-found';
import { Login } from './components/login/login';
import { Video } from './components/actress/video/video';
import { Videos } from './components/actress/videos/videos';
import { Logup } from './components/logup/logup';
import { guestGuard } from './guards/guest.guard';
import { Actresses } from './components/actress/actresses/actresses';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'connexion',
    component: Login,
    canActivate: [guestGuard],
  },
  {
    path: 'inscription',
    component: Logup,
    canActivate: [guestGuard],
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
    path: 'actrice/:id',
    component: Actresses,
  },
  {
    path: '**',
    component: NotFound,
  },
];
