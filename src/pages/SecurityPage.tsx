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
      Sync is optional and uses Supabase for accounts and storage. Your notes are encrypted with a
      random 256-bit key made on your device. This is how it works for accounts created since v0.4.8:
    </p>
    <ol>
      <li>
        Your device turns your password into a second key, using PBKDF2 with SHA-256 and 600,000
        rounds. That key locks the notes key, and only the locked copy is saved with your account.
      </li>
      <li>It encrypts each note with AES-GCM, using a new random 96-bit value every time.</li>
      <li>
        To sign in, it sends <Source file="src/utils/login.ts">a code made from your password</Source>
        , not the password. The code does not open your notes.
      </li>
      <li>Your other devices unlock the same notes key with your password and decrypt the notes.</li>
    </ol>
    <p>
      <strong>Older accounts:</strong> if you signed up before v0.4.8, your password itself is sent to
      Supabase over HTTPS when you sign in. That stops once you change or reset your password. Update
      texō on all your devices first.
    </p>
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

    <h2>Locked notes</h2>
    <p>
      You can lock a note with its own password. Its text and drawings are then{' '}
      <Source file="src/utils/lockedNote.ts">encrypted with that password</Source>, on your device and
      in the cloud. The title and your password hint stay readable on your device. If you forget a
      note&apos;s password, nobody can open the note, including us.
    </p>
    <p>
      Notes you locked before v0.4.5 were only hidden. Open each one once and texō encrypts it.
    </p>

    <h2>Limits you should know about</h2>
    <ul>
      <li>
        <strong>The first sign-in on a device can send what you typed.</strong> If the code is
        refused, texō tries the password as well, because the account may be an older one. This stops
        on that device after you have signed in with a code.
      </li>
      <li>
        <strong>On your device, texō only encrypts the notes you lock.</strong> Anyone who can use your
        unlocked device account may be able to read the others. Use your system&apos;s disk encryption and a
        screen lock.
      </li>
      <li>
        <strong>The app lock does not encrypt anything.</strong> On Android and Mac, texō can ask for
        your fingerprint, Touch ID or screen lock before it opens. That keeps out someone who picks up
        your unlocked device. To encrypt a note, lock the note itself.
      </li>
      <li>
        <strong>Shared notes are readable.</strong> Sharing{' '}
        <Source file="src/utils/shareUtils.ts">makes a copy without encryption</Source> that anyone
        with the link can open. If you were signed in when you made the link, you can turn it off.
        Without an account, the link holds the note itself and cannot be turned off.
      </li>
      <li>
        <strong>There has been no independent security audit.</strong> If you need one, look at{' '}
        <a href="/vs/standard-notes">Standard Notes</a>.
      </li>
    </ul>

    <h2 id="forgotten-password">If you forget your password</h2>
    <p>
      You can reset it by email. The new password signs you in, but it cannot open notes that were
      locked with the old one. For that you need one of these:
    </p>
    <ul>
      <li>your recovery key, which you create in Settings and keep somewhere safe</li>
      <li>a device that is still signed in</li>
      <li>your earlier password, if you remember it later</li>
    </ul>
    <p>
      Without any of them, the encrypted copies in the cloud cannot be opened. Create a recovery key
      now, before you need it.
    </p>

    <h2>Getting your data out</h2>
    <p>
      You can export a note as PDF, Markdown, plain text or HTML, or export several notes as a ZIP
      file. Export all notes, in Settings, makes a backup that texō can import again. Locked notes stay
      encrypted in it, but the rest can be read by anyone who has the file. You can also delete your account and its cloud notes from inside the app. Share links
      are stored separately from your account&apos;s notes.
    </p>
  </Article>
);
