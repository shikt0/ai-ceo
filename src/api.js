export default async function api(path, body) {
  let r = await fetch('/api/' + path, {
    method: body === undefined ? 'GET' : 'POST',
    headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
    credentials: 'same-origin',
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  let data = await r.json();
  if (!r.ok) throw new Error(data.error || 'Request failed');
  return data;
}
