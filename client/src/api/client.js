/**
 * /api/... への fetch をラップし、エラー時は詳細設計書 2章の error オブジェクト形式を投げる共通関数
 *
 * @param {string} path - '/api/...' から始まる相対パス
 * @param {RequestInit & { body?: unknown }} [options]
 * @returns {Promise<any>}
 */
export async function apiFetch(path, options = {}) {
  const { body, headers, ...rest } = options;

  const isFormData = typeof FormData !== 'undefined' && body instanceof FormData;
  const hasJsonBody = body !== undefined && !isFormData && typeof body !== 'string';

  const response = await fetch(path, {
    credentials: 'same-origin',
    ...rest,
    headers: {
      ...(body !== undefined && !isFormData ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: hasJsonBody ? JSON.stringify(body) : body,
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => null);

    const apiError = payload?.error ?? {
      code: 'INTERNAL_ERROR',
      message: 'エラーが発生しました。時間をおいて再度お試しください',
    };

    const err = new Error(apiError.message);
    err.code = apiError.code;
    if (apiError.details !== undefined) {
      err.details = apiError.details;
    }
    err.status = response.status;
    throw err;
  }

  if (response.status === 204) {
    return null;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }

  return null;
}

export default apiFetch;
