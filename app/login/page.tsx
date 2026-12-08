'use client';
import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AuthShell from '@/components/AuthShell';
import { createClient, isSupabaseConfigured } from '@/lib/supabase';
import { resgatarCompras } from '@/lib/acesso';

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
    // Primeiro resgata o que foi comprado antes da conta; quem decide o acesso é a /area.
    const novos = await resgatarCompras();
    window.location.href = novos.length ? '/obrigada' : '/area';
  }
  async function porLink() {
    if (!email) { setMsg('Digite o e-mail da compra.'); return; }
    if (!isSupabaseConfigured()) { setMsg('Supabase ainda não configurado — veja o README (variáveis de ambiente).'); return; }
    setMsg('Enviando…');
    const { error } = await createClient().auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/entrar`, shouldCreateUser: true } });
    setMsg(error ? 'Não consegui enviar: ' + error.message : 'Pronto. Abra o e-mail e toque no link para entrar (confira o spam).');
  }
  return (
    <AuthShell title="Entrar na comunidade" sub="Use o e-mail da compra. Sem senha? Peça o link de acesso.">
      <form onSubmit={submit}>
        <label className="field-label" htmlFor="email">E-mail</label>
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" />
        <label className="field-label" htmlFor="senha">Senha</label>
        <input id="senha" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Sua senha" />
        <button className="btn" type="submit">Entrar</button>
        <button className="btn-ghost" type="button" onClick={porLink} style={{ marginTop: 10 }}>Entrar sem senha (link no e-mail)</button>
        {msg && <p className="toast" role="status">{msg}</p>}
      </form>
      <p className="fineprint center">Ainda não tem acesso? <Link href="/cadastro">Criar acesso</Link></p>
    </AuthShell>
  );
}
export default function LoginPage() {
  return <Suspense><LoginForm /></Suspense>;
}
