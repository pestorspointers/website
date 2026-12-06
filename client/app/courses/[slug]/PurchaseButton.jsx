'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

/**
 * Sends the buyer to Stripe checkout. Someone who isn't signed in creates an
 * account (or signs in) first and is brought back with ?buy=1, which opens
 * checkout straight away so they never have to press Buy twice.
 */
export default function PurchaseButton({ courseId, slug, isAuthenticated, autoStart = false }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const started = useRef(false);

  const buy = useCallback(async () => {
    // Checkout needs an account to attach the purchase to.
    if (!isAuthenticated) {
      const next = `/courses/${slug}?buy=1`;
      router.push(`/register?next=${encodeURIComponent(next)}`);
      return;
    }

    setError('');
    setLoading(true);

    try {
      const { data } = await api.post(`/api/v1/courses/${courseId}/checkout`);
      window.location.href = data.url;
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, [courseId, slug, isAuthenticated, router]);

  useEffect(() => {
    if (autoStart && isAuthenticated && !started.current) {
      started.current = true;
      buy();
    }
  }, [autoStart, isAuthenticated, buy]);

  return (
    <>
      <button
        type="button"
        onClick={buy}
        disabled={loading}
        className="w-full py-3 bg-[#f53100] text-white font-bold rounded-xl hover:bg-[#d42a00] transition-colors disabled:opacity-50"
      >
        {loading ? 'Opening checkout…' : 'Buy now'}
      </button>

      {!isAuthenticated && (
        <p className="text-xs text-gray-500 text-center mt-2">
          You&apos;ll create a free account first, so you can watch after paying.
        </p>
      )}

      {error && <p className="text-sm text-red-600 mt-3">{error}</p>}
    </>
  );
}
