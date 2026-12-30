import React from 'react';
import { Article, Ext, Source } from '../components/Article';

export const ImportPage: React.FC = () => (
  <Article
    title="Import your notes into texō"
    intro="texō reads exports from Apple Notes, Notion, Obsidian, Evernote, Google Keep and others, as well as Markdown, text and HTML files. Export from your current app, then bring the files in."
    related={['/vs/apple-notes', '/vs/obsidian', '/install', '/security']}
  >
    <h2>Import files into texō</h2>
    <ol>
      <li>Open texō on your computer, or open the web app.</li>
      <li>Click the Import Notes button in the top bar.</li>
      <li>
        Choose your <code>.md</code>, <code>.txt</code>, <code>.html</code>, <code>.enex</code> or{' '}
        <code>.zip</code> files.
      </li>
    </ol>
    <p>
      You need texō v0.4.9 or newer, or the web app. To bring pictures along, import a ZIP that has
      both the notes and the pictures. Notes inside folders are imported without the folders.
    </p>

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
      <li>
        Import the saved file into texō. If the note has pictures, compress the note and its pictures
        into one ZIP and import that.
      </li>
    </ol>

    <h2 id="notion">From Notion</h2>
    <ol>
      <li>Export your pages from Notion in the Markdown format. You get a ZIP file.</li>
      <li>Import the ZIP into texō.</li>
    </ol>
    <p>Notion databases export as CSV files, which texō does not import.</p>

    <h2 id="obsidian">From Obsidian</h2>
    <ol>
      <li>Find your vault folder on your computer. Its notes are Markdown files.</li>
      <li>Compress the folder into a ZIP file.</li>
      <li>Import the ZIP into texō.</li>
    </ol>
    <p>
      Pictures and tags come along. Links between notes, such as <code>[[Note name]]</code>, stay as
      plain text. Plugins and canvases do not carry over.
    </p>

    <h2 id="evernote">From Evernote</h2>
    <ol>
      <li>In the Evernote app on your computer, export a notebook in the ENEX format.</li>
      <li>
        Import the <code>.enex</code> file into texō. Every note in it is added, with its pictures,
        tags and dates.
      </li>
    </ol>

    <h2 id="google-keep">From Google Keep</h2>
    <ol>
      <li>
        Open <Ext href="https://takeout.google.com">Google Takeout</Ext>, select only Keep, and
        create an export as a ZIP.
      </li>
      <li>Download the ZIP and import it into texō. Notes in the bin are left out.</li>
    </ol>

    <h2 id="other-apps">From other apps</h2>
    <ul>
      <li>
        <strong>Standard Notes:</strong> download a decrypted backup and import it. An encrypted one
        cannot be read.
      </li>
      <li>
        <strong>Simplenote:</strong> import the ZIP it exports.
      </li>
      <li>
        <strong>Joplin and Bear:</strong> export as Markdown or TextBundle, compress the folder into a
        ZIP and import it.
      </li>
    </ul>

    <h2 id="leaving">Taking your notes to another app</h2>
    <p>
      Export a note, or several at once, as Markdown. Apps such as Obsidian, Notion and Joplin read
      Markdown. If a note has pictures or drawings placed as pictures, you get a ZIP with the pictures
      next to the note. Pen strokes drawn over a note are only in PDF exports and texō backups.
    </p>

    <h2>What carries over</h2>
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
            <td>Headings, with deeper levels shown as level 3</td>
            <td>Attachments that are not pictures</td>
          </tr>
          <tr>
            <td>Bold, italic, strikethrough and highlights</td>
            <td>Links between notes, which stay as text</td>
          </tr>
          <tr>
            <td>Checklists and lists, including lists inside lists</td>
            <td>Folders and notebooks</td>
          </tr>
          <tr>
            <td>Tables, pictures and block formulas</td>
            <td>Formulas inside a sentence, which stay as text</td>
          </tr>
          <tr>
            <td>Code blocks, quotes, dividers and web links</td>
            <td>Databases</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      The rules are in the <Source file="src/utils/noteImport.ts">import code on GitHub</Source>
      . Try a few notes first, and keep your originals until you have checked the result.
    </p>
  </Article>
);
