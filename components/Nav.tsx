'use client';
import Link from 'next/link';
import { createClient, isSupabaseConfigured } from '@/lib/supabase';

export default function Nav() {
  async function logout() {
    await createClient().auth.signOut();
    window.location.href = '/login';
  }
  return (
    <nav className="nav">
      <Link href="/area"><strong>🌙 Ritual Desliga</strong></Link>
      <Link href="/area">Início</Link>
      <Link href="/area/feed">Feed</Link>
      <Link href="/area/bonus">Bônus</Link>
      <Link href="/area/rotina-21">Rotina 21 Dias</Link>
      <span style={{ flex: 1 }} />
      <button className="btn-ghost" onClick={logout}>Sair</button>
    </nav>
  );
}
export { isSupabaseConfigured };
