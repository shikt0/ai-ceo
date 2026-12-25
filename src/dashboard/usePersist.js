import { useEffect, useState } from 'react';

function stored(k, init) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? init;
  } catch {
    // Unavailable storage or an invalid value.
    return init;
  }
}

export default function usePersist(k, init) {
  const [v, set] = useState(() => stored(k, init));
  useEffect(() => localStorage.setItem(k, JSON.stringify(v)), [k, v]);
  return [v, set];
}
