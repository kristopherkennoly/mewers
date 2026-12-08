'use client';
import { useState } from 'react';
import Link from 'next/link';
import AuthShell from '@/components/AuthShell';
import { createClient, isSupabaseConfigured } from '@/lib/supabase';
import { resgatarCompras } from '@/lib/acesso';

export default function CadastroPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg('Criando acesso…');
    if (!isSupabaseConfigured()) { setMsg('Supabase ainda não configurado — veja o README.'); return; }
    const expected = process.env.NEXT_PUBLIC_ACCESS_CODE || '';
    // Código é só um atalho de liberação manual. Sem código, a conta é criada e a
    // compra feita na Ticto com o mesmo e-mail é resgatada (resgatarCompras).
    if (expected && code.trim() && code.trim() !== expected) { setMsg('Código de acesso inválido. Confira o código recebido após a compra.'); return; }
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name }, emailRedirectTo: `${window.location.origin}/entrar` } });
    if (error) {
      setMsg(/already|registered|exists/i.test(error.message)
        ? 'Esse e-mail já tem acesso. Entre pela tela de login (dá para entrar sem senha, pelo link no e-mail).'
        : 'Não consegui criar: ' + error.message);
      return;
    }
    if (data.user) {
      await supabase.from('profiles').upsert({ id: data.user.id, email, full_name: name, has_access: Boolean(expected && code.trim() === expected), access_source: expected ? 'codigo' : 'manual' });
    }
    if (data.session) {
      // Já logado: puxa a compra feita antes da conta e entra direto.
      const novos = await resgatarCompras();
      window.location.href = novos.length ? '/obrigada' : '/area';
      return;
    }
    setMsg('Conta criada. Confirme pelo link que chegou no seu e-mail e o app abre com a sua compra.');
  }
  return (
    <AuthShell title="Criar acesso" sub="Já comprou? Use o mesmo e-mail da compra: o seu programa abre assim que a conta for criada.">
      <form onSubmit={submit}>
        <label className="field-label" htmlFor="nome">Nome</label>
        <input id="nome" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" />
        <label className="field-label" htmlFor="email">E-mail da compra</label>
        <input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" />
        <label className="field-label" htmlFor="senha">Senha (mín. 6 caracteres)</label>
        <input id="senha" type="password" autoComplete="new-password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Crie uma senha" />
        <label className="field-label" htmlFor="codigo">Código de acesso (se você recebeu um)</label>
        <input id="codigo" value={code} onChange={(e) => setCode(e.target.value)} placeholder="Opcional por enquanto" />
        <button className="btn" type="submit">Criar meu acesso</button>
        {msg && <p className="toast" role="status">{msg}</p>}
      </form>
      <p className="fineprint center">Já tem acesso? <Link href="/login">Entrar</Link></p>
    </AuthShell>
  );
}
