import React from 'react';
import { Article, Ext, Source } from '../components/Article';

export const ImportPage: React.FC = () => (
  <Article
    title="Import your notes into texō"
    intro="texō imports Markdown, plain text and HTML files, one at a time or together in a ZIP. Export from your current app, then bring the files in."
    related={['/vs/apple-notes', '/vs/obsidian', '/install', '/security']}
  >
    <h2>Import files into texō</h2>
    <ol>
      <li>Open texō on your computer, or open the web app.</li>
      <li>Click the Import Notes button in the top bar.</li>
      <li>
        Choose your <code>.md</code>, <code>.txt</code>, <code>.html</code> or <code>.zip</code>{' '}
        files.
      </li>
    </ol>
    <p>Each file becomes one note. Files inside folders in a ZIP are imported without the folders.</p>

    <h2 id="texo-backup">From a texō backup</h2>
    <p>
      In Settings, Export all notes saves everything as one file. Import that file the same way to
      bring your notes back. It never overwrites a note you already have.
    </p>

    <h2 id="apple-notes">From Apple Notes</h2>
    <ol>
      <li>In Notes on your Mac, select a note.</li>
      <li>
        Choose File, then Export To, then Markdown. Apple describes this in its{' '}
        <Ext href="https://support.apple.com/guide/notes/import-export-and-print-notes-not201900c07/mac">
          Notes guide for Mac
        </Ext>
        . Older versions of macOS may not offer Markdown.
      </li>
      <li>Import the saved file into texō.</li>
    </ol>

    <h2 id="notion">From Notion</h2>
    <ol>
      <li>Export your pages from Notion in the Markdown format. You get a ZIP file.</li>
      <li>Import the ZIP into texō.</li>
      <li>
        If no notes appear, unzip it first. When there is another ZIP inside, import that one.
      </li>
    </ol>
    <p>Notion databases export as CSV files, which texō does not import.</p>

    <h2 id="obsidian">From Obsidian</h2>
    <ol>
      <li>Find your vault folder on your computer. Its notes are Markdown files.</li>
      <li>Compress the folder into a ZIP file.</li>
      <li>Import the ZIP into texō.</li>
    </ol>
    <p>
      Links between notes, such as <code>[[Note name]]</code>, stay as plain text. Plugins and
      canvases do not carry over.
    </p>

    <h2>What carries over from Markdown</h2>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Converted</th>
            <th scope="col">Not converted</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Headings, up to level 3</td>
            <td>Images and attachments</td>
          </tr>
          <tr>
            <td>Bold, italic, strikethrough and highlights</td>
            <td>Tables, which stay as plain text</td>
          </tr>
          <tr>
            <td>Checklists, bullet lists and numbered lists</td>
            <td>Nested lists, which become a single level</td>
          </tr>
          <tr>
            <td>Code blocks, quotes, dividers and web links</td>
            <td>Links between notes, such as <code>[[Note name]]</code></td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The rules are in the <Source file="src/utils/noteExportImport.ts">import code on GitHub</Source>
      . Try a few notes first, and keep your originals until you have checked the result.
    </p>
  </Article>
);
