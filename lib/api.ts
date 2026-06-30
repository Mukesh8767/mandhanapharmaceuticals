const API_URL = process.env.NEXT_PUBLIC_API_URL || 'https://uv0bsng6yh.execute-api.ap-south-1.amazonaws.com/dev/api';

export async function fetchAPI<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  let path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  if (!path.startsWith('/public/')) {
    path = `/public${path}`;
  }
  const url = `${API_URL}${path}`;
  
  const defaultOptions: RequestInit = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=59',
      ...options.headers,
    },
    next: {
      revalidate: 3600,
      ...options.next,
    }
  };

  const response = await fetch(url, defaultOptions);
  
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Failed to fetch API from: ${url}`);
  }

  const payload = await response.json();
  return payload.data;
}
