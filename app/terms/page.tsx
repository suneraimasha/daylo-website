import type { Metadata } from 'next';
import Link from 'next/link';
import { supportEmail } from '../support';

export const metadata: Metadata = { title: 'Terms of Use — Daylo' };

export default function Terms() {
  return <main className="legal wrap">
    <Link href="/" className="back">← Back to Daylo</Link>
    <h1>Terms of Use</h1>
    <p className="notice">Last updated December 17, 2026</p>
    <h2>About Daylo</h2>
    <p>Daylo is a personal organization app for journaling, planning and tracking money. Use the app and website responsibly and lawfully. Your personal records remain yours.</p>
    <h2>Financial records</h2>
    <p>The money tracker and reports are intended for personal record-keeping, not professional financial, accounting or investment advice. Check your records and calculations before relying on them for decisions.</p>
    <h2>Downloads and updates</h2>
    <p>Install Daylo only from official download links published by the app owner. Features may vary by app version and device. Keep your Android device and app updated where possible.</p>
    <h2>Backups and security</h2>
    <p>Keep independent backups of important records. Before uninstalling, clearing app data or changing devices, verify that any needed backups and attachments can be restored. Google Drive backup is optional and depends on Google account access, storage availability and connectivity. Use app-lock features and keep your device secure.</p>
    <h2>Privacy and third-party services</h2>
    <p>See the <Link href="/privacy/">Privacy Policy</Link> for details about local storage, optional Google Drive features and website hosting. Third-party services are also subject to their own terms.</p>
    <h2>Support</h2>
    <p>For questions, feedback or help with Daylo, contact <a href={'mailto:' + supportEmail}>{supportEmail}</a>.</p>
  </main>;
}
