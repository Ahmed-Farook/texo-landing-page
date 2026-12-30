import React from 'react';
import { Article, Ext } from '../components/Article';
import { useLatestRelease } from '../utils/releaseLinks';

export const InstallPage: React.FC = () => {
  const links = useLatestRelease();
  return (
    <Article
      title="Install texō on macOS, Windows or Android"
      intro="texō has free apps for macOS, Windows and Android, and a web app for everything else. The downloads are not signed with paid developer certificates, so your system may warn you the first time."
      related={['/import', '/security', '/vs/apple-notes']}
    >
      <h2>Requirements</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th scope="col">Platform</th>
              <th scope="col">You need</th>
              <th scope="col">Download</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>macOS</td>
              <td>macOS 13 or later on Apple Silicon (M1 or later). Intel Macs can use the web app.</td>
              <td>
                <a href={links.macDmgUrl}>.dmg file</a>
              </td>
            </tr>
            <tr>
              <td>Windows</td>
              <td>Windows 10 or 11, 64-bit</td>
              <td>
                <a href={links.winExeUrl}>.exe installer</a>
              </td>
            </tr>
            <tr>
              <td>Android</td>
              <td>Android 7.0 or later</td>
              <td>
                <a href={links.androidApkUrl}>.apk file</a>
              </td>
            </tr>
            <tr>
              <td>iPhone, iPad, Linux</td>
              <td>A modern browser</td>
              <td>
                <Ext href={links.webAppUrl}>Web app</Ext>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        All files come from the <Ext href={links.releasePageUrl}>texō releases page on GitHub</Ext>.
        Only bypass a warning for a file you downloaded from there.
      </p>

      <h2 id="macos">macOS</h2>
      <ol>
        <li>Open the .dmg file and drag texō to your Applications folder.</li>
        <li>Open texō. macOS may block it because the app is not notarized by Apple.</li>
        <li>
          Open System Settings, then Privacy &amp; Security. Scroll down and click Open Anyway. These
          are <Ext href="https://support.apple.com/en-us/102445">Apple&apos;s steps</Ext> for opening
          an app it cannot check.
        </li>
        <li>Click Open when the warning appears again.</li>
      </ol>
      <p>
        If macOS says the app is damaged, open Terminal and run the command below. It removes the
        download flag from texō only.
      </p>
      <p>
        <code>xattr -cr /Applications/texo.app</code>
      </p>

      <h2 id="windows">Windows</h2>
      <ol>
        <li>Run the .exe installer.</li>
        <li>
          If you see &quot;Windows protected your PC&quot;, click More info, then Run anyway. The
          warning appears because the installer is not code-signed.
        </li>
        <li>Choose where to install texō and finish the setup.</li>
      </ol>

      <h2 id="android">Android</h2>
      <p>texō is not on Google Play. You install it from the .apk file.</p>
      <ol>
        <li>Download the .apk file on your phone or tablet and open it.</li>
        <li>If Android asks, allow your browser to install unknown apps.</li>
        <li>Tap Install.</li>
      </ol>
      <p>
        To add a widget, touch and hold an empty part of your home screen, choose Widgets, and find
        texō. There are widgets for checklists and quick notes.
      </p>

      <h2 id="ios-linux">iPhone, iPad and Linux</h2>
      <p>
        There is no texō app for iOS, iPadOS or Linux yet. Use the{' '}
        <Ext href={links.webAppUrl}>web app</Ext> in your browser. After the first visit it also opens
        without a connection. On a phone it has the same layout as the Android app.
      </p>
      <p>To keep it on your iPhone or iPad like an app:</p>
      <ol>
        <li>Open the web app in Safari.</li>
        <li>Tap Share, then Add to Home Screen.</li>
        <li>Open texō from its icon.</li>
      </ol>
    </Article>
  );
};
