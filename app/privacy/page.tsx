import type { Metadata } from 'next';
import Link from 'next/link';
import { supportEmail } from '../support';

export const metadata: Metadata = { title: 'Privacy Policy — Daylo' };

export default function Privacy() {
  return <main className="legal wrap">
    <Link href="/" className="back">← Back to Daylo</Link>
    <h1>Privacy Policy</h1>
    <p className="notice">Last updated December 26, 2026</p>
    <p>This policy describes how the Daylo Android app and its official website handle your information.</p>
    <h2>Information stored on your device</h2>
    <p>Daylo is designed to work offline. Your diary entries, moods, tags, tasks, notes, financial records, and attached photos, recordings and receipts are stored locally unless you choose to use cloud features or export your data. Daylo uses app-private storage and offers an optional app lock. An app lock is not a guarantee of encryption for all stored content.</p>
    <h2>Android permissions</h2>
    <p>Daylo uses device permissions for features you choose to use, such as recording audio, sending reminders and unlocking with biometrics. Biometric authentication is handled by Android; Daylo does not receive your raw fingerprint or biometric template.</p>
    <h2>Google sign-in and Drive backup</h2>
    <p>If you connect Google Drive, Daylo uses Google sign-in and your account identifier and email to identify the connected account. With your authorization, it uses the Drive application-data scope (drive.appdata) to store and retrieve Daylo backup files and supported media in your Google Drive application-data folder, not to browse your personal Drive files.</p>
    <p>Backups can include diary content, moods, tags, tasks, notes, finance records and attachments. If enabled, automatic backup and cloud media features may transfer this information to Google Drive without a manual backup each time. Daylo uses Google account and Drive data for the user-facing backup, restore and media retrieval features. These transfers go to Google Drive rather than a Daylo-operated backup server. Daylo does not sell Google user data or use it for advertising.</p>
    <p>Daylo’s use and transfer of information received from Google APIs will adhere to the <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>, including its Limited Use requirements. Google also handles information under its own <a href="https://policies.google.com/privacy">Privacy Policy</a>.</p>
    <h2>Data retention and deletion</h2>
    <p>Local records remain on your device until deleted, cleared or the app is uninstalled. Review the app’s recycle bin and storage settings when deleting records. Existing cloud backups and exported copies may remain even after you delete local data or uninstall Daylo.</p>
    <p>You can disable automatic backup or disconnect your Google account in Daylo. You may also revoke access through your <a href="https://myaccount.google.com/connections">Google Account connections</a>. Revoking access alone does not necessarily delete backups. To remove stored application data, review Google Drive’s Settings → Manage apps and the options for deleting hidden app data. Deleting backups can prevent you from restoring your records.</p>
    <h2>App updates</h2>
    <p>The website and Daylo 2.2.1 or later contact GitHub to check the latest public release. Daylo checks on opening after unlock and when you select Check for updates. GitHub receives normal connection information such as your IP address. Daylo does not send diary entries, backups or Google account details for these checks.</p>
    <p>Downloads start when you choose to update. Daylo saves the APK temporarily in its private cache and verifies it before requesting installation. Android may ask you to allow installation from Daylo and confirm the update.</p>
    <h2>Website and support</h2>
    <p>The official website is a static information site hosted on Vercel. It has no Daylo account system, database, contact form or embedded analytics tracker. The hosting provider may process technical request information, such as IP addresses and access logs, to deliver and protect the site. See <a href="https://vercel.com/legal/privacy-notice">Vercel’s Privacy Notice</a>.</p>
    <p>If you email support, we receive your email address, message and any attachments you choose to send, so we can respond. Please do not send passwords, account tokens, or unnecessary private diary or financial content.</p>
    <h2>Contact</h2>
    <p>For privacy questions or help with removing your data, email <a href={'mailto:' + supportEmail}>{supportEmail}</a>.</p>
  </main>;
}
