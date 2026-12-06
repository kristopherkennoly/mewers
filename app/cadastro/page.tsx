'use client';
import { useState } from 'react';
import Link from 'next/link';
import { createClient, isSupabaseConfigured } from '@/lib/supabase';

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
    // Se um código de acesso estiver configurado, ele é obrigatório.
    // Se não estiver, o cadastro é criado pendente e o dono libera manualmente.
    if (expected && code.trim() !== expected) { setMsg('Código de acesso inválido. Confira o código recebido após a compra.'); return; }
    const supabase = createClient();
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: name } } });
    if (error) { setMsg('Não consegui criar: ' + error.message); return; }
    if (data.user) {
      await supabase.from('profiles').upsert({ id: data.user.id, email, full_name: name, has_access: Boolean(expected && code.trim() === expected), access_source: expected ? 'codigo' : 'manual' });
    }
    setMsg(expected
      ? 'Acesso criado e liberado. Faça login.'
      : 'Cadastro criado. Seu acesso será liberado após a confirmação da compra — aguarde o e-mail ou fale com o suporte.');
  }
  return (
    <main className="container">
      <div className="hero" style={{ textAlign: 'center' }}>
        <div className="moon">✦</div>
        <h1 style={{ fontSize: 28 }}>Criar acesso</h1>
        <p>O acesso à área é liberado após a compra do Ritual Desliga (R$ 27). Se você já comprou, use o código de acesso recebido.</p>
      </div>
      <form onSubmit={submit} className="card">
        <label>Nome</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome" />
        <label>E-mail da compra</label>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" />
        <label>Senha (mín. 6 caracteres)</label>
        <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Crie uma senha" />
        <label>Código de acesso (se você recebeu um)</label>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Opcional por enquanto" />
        <button className="btn" type="submit">Criar meu acesso →</button>
        {msg && <p className="small" style={{ marginTop: 12 }}>{msg}</p>}
        <p className="small" style={{ textAlign: 'center', marginTop: 14 }}><Link href="/login">Já tenho acesso — entrar</Link></p>
      </form>
    </main>
  );
}
