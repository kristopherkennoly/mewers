'use client';
import { createClient } from './supabase';

/**
 * Progresso dos programas novos (tabela program_progress, ver
 * supabase/migracao-programas.sql). Se a tabela ainda não existir ou a
 * rede falhar, guarda neste aparelho (localStorage) para a pessoa não
 * perder o que marcou. O Ritual Desliga continua na tabela progress.
 */
export type ModuleState = { completed: boolean; checklist: boolean[] };
export type ProgramState = Record<number, ModuleState>;

const key = (programId: string) => `mewers-prog-${programId}`;

function local(programId: string): ProgramState {
  try { return JSON.parse(localStorage.getItem(key(programId)) || '{}'); } catch { return {}; }
}

export async function lerProgresso(userId: string, programId: string): Promise<ProgramState> {
  const fallback = local(programId);
  try {
    const { data, error } = await createClient()
      .from('program_progress')
      .select('module_n, completed, checklist')
      .eq('user_id', userId)
      .eq('program_id', programId);
    if (error || !Array.isArray(data)) return fallback;
    const out: ProgramState = { ...fallback };
    for (const r of data as { module_n: number; completed: boolean; checklist: boolean[] }[]) {
      out[r.module_n] = { completed: r.completed, checklist: Array.isArray(r.checklist) ? r.checklist : [] };
    }
    return out;
  } catch {
    return fallback;
  }
}

export async function salvarEtapa(userId: string, programId: string, n: number, state: ModuleState): Promise<'nuvem' | 'aparelho'> {
  const all = local(programId);
  all[n] = state;
  try { localStorage.setItem(key(programId), JSON.stringify(all)); } catch { /* sem espaço */ }
  try {
    const { error } = await createClient().from('program_progress').upsert({
      user_id: userId, program_id: programId, module_n: n,
      completed: state.completed, checklist: state.checklist, updated_at: new Date().toISOString(),
    }, { onConflict: 'user_id,program_id,module_n' });
    return error ? 'aparelho' : 'nuvem';
  } catch {
    return 'aparelho';
  }
}
