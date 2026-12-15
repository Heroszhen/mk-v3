import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Blog } from './components/blog/blog/blog';
import { Article } from './components/blog/article/article';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
    {
        path: '',
        component: Home,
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
        path: '**',
        component: NotFound,
    },
];
