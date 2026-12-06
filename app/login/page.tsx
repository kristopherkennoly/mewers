'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { createClient, isSupabaseConfigured } from '@/lib/supabase';

function LoginForm() {
  const params = useSearchParams();
  const [email, setEmail] = useState(params.get('email') || '');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg('Entrando…');
    if (!isSupabaseConfigured()) { setMsg('Supabase ainda não configurado — veja o README (variáveis de ambiente).'); return; }
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setMsg('Não consegui entrar: ' + error.message); return; }
    const { data } = await supabase.auth.getUser();
    const { data: profile } = await supabase.from('profiles').select('has_access').eq('id', data.user?.id).single();
    if (profile && !profile.has_access) {
      setMsg('Login ok, mas seu acesso ainda não foi liberado. Aguarde a confirmação da compra ou fale com o suporte.');
      return;
    }
    window.location.href = '/area';
  }
  return (
    <main className="container">
      <h1>Entrar na área</h1>
      <p className="muted">Use o e-mail e a senha criados no cadastro. O acesso é liberado após a confirmação da compra.</p>
      <form onSubmit={submit} className="card">
        <label>E-mail</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <label>Senha</label>
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        <button className="btn" type="submit">Entrar</button>
        <p>{msg}</p>
        <p className="small">Ainda não tem acesso? <Link href="/cadastro">Criar acesso com código</Link> · <Link href="/">Voltar</Link></p>
      </form>
    </main>
  );
}
export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
