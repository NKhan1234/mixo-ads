export const fetcher = async (url) => {
  const res = await fetch(url);

  if (!res.ok) {
    const error = new Error(`API Error: ${res.status}`);
    error.status = res.status;
    throw error;
  }

  return await res.json();
};
