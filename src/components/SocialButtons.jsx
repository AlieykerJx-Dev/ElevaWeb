import { useEffect, useState } from 'react';
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaLink,
  FaPinterest,
  FaTelegram,
  FaTiktok,
  FaTwitter,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import {
  SiDiscord,
  SiSnapchat,
  SiSpotify,
  SiThreads,
} from 'react-icons/si';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient';

const ICON_REGISTRY = {
  instagram: FaInstagram,
  facebook: FaFacebook,
  whatsapp: FaWhatsapp,
  tiktok: FaTiktok,
  youtube: FaYoutube,
  twitter: FaTwitter,
  x: FaXTwitter,
  telegram: FaTelegram,
  pinterest: FaPinterest,
  linkedin: FaLinkedin,
  discord: SiDiscord,
  snapchat: SiSnapchat,
  threads: SiThreads,
  spotify: SiSpotify,
  link: FaLink,
};

function isActiveFlag(value) {
  return value === true || value === 'true' || value === 1 || value === '1';
}

function resolveIcon(iconName) {
  const key = String(iconName ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  return ICON_REGISTRY[key] ?? FaLink;
}

export default function SocialButtons({ variant = 'footer' }) {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      if (!isSupabaseConfigured) {
        setLinks([]);
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('social_networks')
          .select('name, url, is_active, icon_name')
          .eq('is_active', true);

        if (error) throw error;

        const active = (data ?? []).filter((row) => isActiveFlag(row.is_active));

        if (!cancelled) setLinks(active);
      } catch (err) {
        console.warn('[SocialButtons]', err?.message);
        if (!cancelled) setLinks([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading || links.length === 0) return null;

  const isFloating = variant === 'floating';

  return (
    <nav
      className={
        isFloating
          ? 'flex items-center justify-center gap-3'
          : 'flex flex-wrap items-center justify-center gap-4'
      }
      aria-label="Redes sociales"
    >
      {links.map((item) => {
        const Icon = resolveIcon(item.icon_name);
        const label = item.name || 'Red social';

        return (
          <a
            key={`${item.url}-${label}`}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={
              isFloating
                ? 'flex h-11 w-11 items-center justify-center rounded-full border border-zinc-700 bg-zinc-900/95 text-zinc-200 shadow-lg transition hover:border-zinc-500 hover:bg-zinc-800 hover:text-white'
                : 'flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900 text-zinc-300 transition hover:border-zinc-600 hover:text-white'
            }
          >
            <Icon className="h-5 w-5" aria-hidden />
          </a>
        );
      })}
    </nav>
  );
}
