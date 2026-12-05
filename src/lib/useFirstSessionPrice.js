import { useState, useEffect } from 'react';
import { getApiUrl } from '../config/api';

let cachedPrice = null;
let fetchPromise = null;

export function useFirstSessionPrice(defaultPrice = 499) {
  const [price, setPrice] = useState(cachedPrice);

  useEffect(() => {
    if (cachedPrice !== null) {
      setPrice(cachedPrice);
      return;
    }

    if (!fetchPromise) {
      fetchPromise = fetch(`${getApiUrl()}/plans`)
        .then((res) => res.json())
        .then((json) => {
          if (json.success && json.data?.length > 0) {
            const single = json.data.find((p) => p.sessionsCount === 1) || json.data[0];
            if (single?.price) {
              cachedPrice = single.price;
              return single.price;
            }
          }
          return defaultPrice;
        })
        .catch(() => defaultPrice);
    }

    fetchPromise.then((val) => setPrice(val));
  }, [defaultPrice]);

  return price;
}
