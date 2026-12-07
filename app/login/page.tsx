'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AuthShell from '@/components/AuthShell';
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
    <AuthShell title="Entrar na comunidade" sub="Use o e-mail e a senha que você criou no cadastro.">
      <form onSubmit={submit}>
        <label className="field-label" htmlFor="email">E-mail</label>
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" />
        <label className="field-label" htmlFor="senha">Senha</label>
        <input id="senha" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Sua senha" />
        <button className="btn" type="submit">Entrar</button>
        {msg && <p className="toast" role="status">{msg}</p>}
      </form>
      <p className="fineprint center">Ainda não tem acesso? <Link href="/cadastro">Criar acesso</Link></p>
    </AuthShell>
  );
}
export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
