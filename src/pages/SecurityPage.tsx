import React from 'react';
import { Article, Source } from '../components/Article';

export const SecurityPage: React.FC = () => (
  <Article
    title="How texō encrypts and stores your notes"
    intro="texō keeps notes on your device. If you sign in to sync, it encrypts them on your device first and uploads the encrypted text. This page covers the details, including the limits."
    related={['/vs/standard-notes', '/import', '/install']}
  >
    <h2>Without an account</h2>
    <p>
      Your notes, folders and drawings stay on your device. They are kept in the{' '}
      <Source file="src/utils/storage.ts">local storage of the app or browser</Source>, and are not
      uploaded unless you create a share link. The app has no ads, analytics or telemetry. It does
      contact GitHub to check for new versions.
    </p>

    <h2>With an account</h2>
    <p>
      Sync is optional and uses Supabase for accounts and storage. When you sign in, your device
      does the following:
    </p>
    <ol>
      <li>
        It derives a 256-bit key from your password using PBKDF2 with SHA-256 and 100,000
        iterations. Your email address is the salt.
      </li>
      <li>It encrypts each note with AES-GCM, using a new random 96-bit value every time.</li>
      <li>It uploads the encrypted text. Your other devices derive the same key and decrypt it.</li>
    </ol>
    <p>
      You can read the code: <Source file="src/utils/crypto.ts">key derivation and encryption</Source>{' '}
      and <Source file="src/utils/supabaseSync.ts">what gets encrypted before upload</Source>.
    </p>

    <h2>What is encrypted in the cloud</h2>
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Encrypted</th>
            <th scope="col">Not encrypted</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Note titles, text and previews</td>
            <td>Your email address</td>
          </tr>
          <tr>
            <td>Drawings</td>
            <td>When each note was created and changed</td>
          </tr>
          <tr>
            <td>Names of folders you create</td>
            <td>Which folder a note is in, by ID, and whether it is pinned or deleted</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2>Limits you should know about</h2>
    <ul>
      <li>
        <strong>One password does two jobs.</strong> The password that creates your encryption key
        also signs you in, so it is{' '}
        <Source file="src/store/AuthContext.tsx">sent to Supabase over HTTPS</Source> when you sign
        in. You are trusting Supabase not to record it.
      </li>
      <li>
        <strong>Notes on your device are not encrypted by texō.</strong> Anyone who can use your
        unlocked device account may be able to read them. Use your system&apos;s disk encryption and a
        screen lock.
      </li>
      <li>
        <strong>Locking a note hides it in the app.</strong> The lock asks for a password or
        biometrics before showing the note. It does not add a second layer of encryption.
      </li>
      <li>
        <strong>Share links are public.</strong> Sharing a note{' '}
        <Source file="src/utils/shareUtils.ts">makes a readable copy</Source> that anyone with the
        link can open.
      </li>
      <li>
        <strong>There has been no independent security audit.</strong> If you need one, look at{' '}
        <a href="/vs/standard-notes">Standard Notes</a>.
      </li>
    </ul>

    <h2 id="forgotten-password">If you forget your password</h2>
    <p>
      texō cannot recover it, and the app has no password reset today. The encrypted copies in the
      cloud can only be decrypted with a key made from that password.
    </p>
    <p>
      If one of your devices is still signed in, open texō there and export your notes before you
      sign out. Keep your password in a password manager, and export a backup from time to time.
    </p>

    <h2>Getting your data out</h2>
    <p>
      You can export a note as PDF, Markdown, plain text or HTML, or export several notes as a ZIP
      file. You can also delete your account and its cloud notes from inside the app. Share links
      are stored separately from your account&apos;s notes.
    </p>
  </Article>
);
