'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import AuthShell from '@/components/AuthShell';
import { createClient } from '@/lib/supabase';
import { resgatarCompras } from '@/lib/acesso';

/**
 * Volta do link de acesso (e-mail da compra, link sem senha ou confirmação de cadastro).
 * Aceita os 3 formatos do Supabase: #access_token (convite enviado pelo servidor),
 * ?code= (link pedido neste navegador) e ?token_hash= (modelo de e-mail próprio).
 * Depois resgata as compras pendentes e abre o app.
 */
export default function EntrarPage() {
  const [msg, setMsg] = useState('Abrindo o seu acesso…');
  const [erro, setErro] = useState(false);
  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const q = new URLSearchParams(window.location.search);
      const h = new URLSearchParams(window.location.hash.slice(1));
      try {
        if (h.get('access_token') && h.get('refresh_token')) {
          const { error } = await supabase.auth.setSession({ access_token: h.get('access_token')!, refresh_token: h.get('refresh_token')! });
          if (error) throw error;
        } else if (q.get('token_hash')) {
          const { error } = await supabase.auth.verifyOtp({ token_hash: q.get('token_hash')!, type: (q.get('type') as 'email' | 'invite' | 'magiclink' | 'signup') || 'email' });
          if (error) throw error;
        } else if (q.get('code')) {
          const { error } = await supabase.auth.exchangeCodeForSession(q.get('code')!);
          if (error) throw error;
        }
        const { data } = await supabase.auth.getSession();
        if (!data.session) throw new Error('sem sessão');
        history.replaceState(null, '', '/entrar');
        const novos = await resgatarCompras();
        window.location.href = novos.length ? '/obrigada' : '/area';
      } catch {
        setErro(true);
        setMsg('Esse link expirou ou já foi usado. Peça um novo na tela de login: é só o e-mail da compra.');
      }
    })();
  }, []);
  return (
    <AuthShell title="Entrando" sub="Seu acesso da Mewers.">
      <p className="toast" role="status">{msg}</p>
      {erro && <p className="fineprint center"><Link href="/login">Pedir um novo link</Link></p>}
    </AuthShell>
  );
}
