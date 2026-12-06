'use client';

import { useEffect } from 'react';

/**
 * TikTok's official creator embed: the profile with its newest videos, playable
 * on the page. TikTok's script turns the blockquote into the player, so it is
 * loaded fresh on every visit, including ones that arrive by in-site navigation.
 */
export default function TikTokEmbed({ username, url }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://www.tiktok.com/embed.js';
    script.async = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <blockquote
      className="tiktok-embed"
      cite={url}
      data-unique-id={username}
      data-embed-type="creator"
      style={{ maxWidth: 780, minWidth: 288, margin: 0 }}
    >
      <section>
        <a target="_blank" rel="noopener noreferrer" href={url}>
          @{username}
        </a>
      </section>
    </blockquote>
  );
}
