const DEFAULT_TIMEOUT_MS = 10000;

const appendParams = (url, params = {}) => {
  const nextUrl = new URL(url);

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      nextUrl.searchParams.set(key, value);
    }
  });

  return nextUrl;
};

const fetchJson = async (url, options = {}) => {
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    options.timeoutMs || DEFAULT_TIMEOUT_MS
  );

  try {
    const response = await fetch(appendParams(url, options.params), {
      method: options.method || 'GET',
      headers: {
        Accept: 'application/json',
        ...options.headers
      },
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`Provider request failed with ${response.status}`);
    }

    return response.json();
  } finally {
    clearTimeout(timeout);
  }
};

module.exports = { fetchJson };
