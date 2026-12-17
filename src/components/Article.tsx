import React from 'react';
import { routes } from '../routes';

interface ArticleProps {
  title: string;
  intro: React.ReactNode;
  /** Paths of related pages to link at the end */
  related: string[];
  children: React.ReactNode;
}

/** Shared layout for the text pages. Typography lives in the .article rules in index.css. */
export const Article: React.FC<ArticleProps> = ({ title, intro, related, children }) => (
  <article className="article max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
    <h1>{title}</h1>
    <p className="article-intro">{intro}</p>
    {children}
    <h2>Keep reading</h2>
    <ul>
      {routes
        .filter((r) => related.includes(r.path))
        .map((r) => (
          <li key={r.path}>
            <a href={r.path}>{r.label}</a>
          </li>
        ))}
      <li>
        <a href="/#platforms">Download texō or open the web app</a>
      </li>
    </ul>
  </article>
);

export const Ext: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
  </a>
);

const SOURCE = 'https://github.com/Ahmed-Farook/texo/blob/main/';

/** Link to a file in the app's source code */
export const Source: React.FC<{ file: string; children: React.ReactNode }> = ({ file, children }) => (
  <Ext href={SOURCE + file}>{children}</Ext>
);
