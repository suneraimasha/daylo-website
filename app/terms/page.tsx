import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = { title: 'Terms — Daylo' };
export default function Terms() {
  return <main className="legal wrap"><Link href="/" className="back">← Back to Daylo</Link><h1>Terms information</h1><p className="notice">Draft for owner review — not final terms of use.</p><h2>About Daylo</h2><p>Daylo is a personal organization app for diaries, planning and tracking money. The money tracker is for personal record-keeping, not professional financial advice.</p><h2>Downloads and backups</h2><p>Use only the official APK release provided by the app owner. Keep backups of important entries and records before changing devices or uninstalling the app.</p><h2>Final terms</h2><p>Licensing, availability, support, applicable law, and any limitations must be confirmed by the app owner before public release.</p></main>;
}
