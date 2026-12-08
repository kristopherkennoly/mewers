// Acesso demo LOCAL: sessão simulada + respostas falsas do Supabase "placeholder".
// Só é incluído no HTML quando o build tem NEXT_PUBLIC_DEMO=1 e não há Supabase real (ver app/layout.tsx).
(()=>{if(window.__semDemo)return;const U='00000000-0000-0000-0000-000000000000';const now=Math.floor(Date.now()/1000);
const s={access_token:'demo',token_type:'bearer',expires_in:36000,expires_at:now+36000,refresh_token:'demo',user:{id:U,aud:'authenticated',role:'authenticated',email:'demo@local.test',user_metadata:{full_name:'Kris'},app_metadata:{},created_at:new Date().toISOString()}};
document.cookie='sb-placeholder-auth-token='+encodeURIComponent(JSON.stringify(s))+'; path=/';sessionStorage.setItem('mewers-resgate-'+U,'1');
const prods=['mandibula-21','ritual-desliga','testosterona-30'];
const of=window.fetch;window.fetch=(u,o)=>{const x=String(u&&u.url||u);if(x.includes('placeholder.supabase.co')){const acc=new Headers((o&&o.headers)||{}).get('accept')||'';let body='[]';
if(acc.includes('vnd.pgrst.object'))body='{"has_access":false,"full_name":"Kris"}';else if(x.includes('user_products'))body=JSON.stringify(prods.map(p=>({product_id:p})));else if(x.includes('progress')&&!x.includes('program_progress'))body=JSON.stringify([1,2,3].map(n=>({night_id:n,completed:true})));
return Promise.resolve(new Response(body,{status:200,headers:{'content-type':'application/json'}}));}return of(u,o)};})();
