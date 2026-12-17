import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export { routes, SITE_URL } from './routes';

export const render = (path: string): string =>
  renderToString(
    <React.StrictMode>
      <App path={path} />
    </React.StrictMode>
  );
