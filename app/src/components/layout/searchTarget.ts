const FIND_TARGET_KEY = 'math-explorer-find-target';

export type FindTarget = {
    path: string;
    term: string;
    at: number;
};

let pending: FindTarget | null = null;

/** 履歴 state が落ちても、遷移先で用語の位置へスクロールできるようにする。 */
export function stashFindTarget(path: string, term: string): number {
    const payload: FindTarget = { path, term, at: Date.now() };
    pending = payload;
    try {
        sessionStorage.setItem(FIND_TARGET_KEY, JSON.stringify(payload));
    } catch {
        // sessionStorage が使えない場合はメモリ上の pending だけで渡す
    }
    return payload.at;
}

export function peekFindTarget(path: string): FindTarget | null {
    if (pending && pending.path === path && pending.term) return pending;
    try {
        const raw = sessionStorage.getItem(FIND_TARGET_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as FindTarget;
        if (parsed.path !== path || !parsed.term) return null;
        if (Date.now() - parsed.at > 20000) return null;
        pending = parsed;
        return parsed;
    } catch {
        return null;
    }
}

export function clearFindTarget() {
    pending = null;
    try {
        sessionStorage.removeItem(FIND_TARGET_KEY);
    } catch {
        // 無視する
    }
}
