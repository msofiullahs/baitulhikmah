<?php

namespace App\Support;

class GalleryVideo
{
    public static function fromUrl(string $url): ?array
    {
        $parts = parse_url($url);
        if (! $parts || strtolower($parts['scheme'] ?? '') !== 'https'
            || isset($parts['user']) || isset($parts['pass']) || isset($parts['port'])) {
            return null;
        }

        $host = strtolower($parts['host'] ?? '');
        $path = $parts['path'] ?? '';
        parse_str($parts['query'] ?? '', $query);

        if ($host === 'youtu.be' || in_array($host, ['youtube.com', 'www.youtube.com', 'm.youtube.com'], true)) {
            $id = match (true) {
                $host === 'youtu.be' => ltrim($path, '/'),
                $path === '/watch' => $query['v'] ?? null,
                preg_match('~^/(?:shorts|live|embed)/([A-Za-z0-9_-]{11})/?$~D', $path, $match) === 1 => $match[1],
                default => null,
            };

            if (is_string($id) && preg_match('/^[A-Za-z0-9_-]{11}$/D', $id)) {
                return [
                    'url' => "https://www.youtube.com/watch?v={$id}",
                    'embed_url' => "https://www.youtube-nocookie.com/embed/{$id}",
                    'provider' => 'YouTube',
                ];
            }
        }

        if (in_array($host, ['instagram.com', 'www.instagram.com'], true)
            && preg_match('~^/(reel|reels|p|tv)/([A-Za-z0-9_-]{1,40})/?$~D', $path, $match)) {
            $type = $match[1] === 'reels' ? 'reel' : $match[1];
            $source = "https://www.instagram.com/{$type}/{$match[2]}/";

            return ['url' => $source, 'embed_url' => $source.'embed/', 'provider' => 'Instagram'];
        }

        if (in_array($host, ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com'], true)
            && preg_match('~^/@([A-Za-z0-9._]{1,50})/video/([0-9]{1,24})/?$~D', $path, $match)) {
            return [
                'url' => "https://www.tiktok.com/@{$match[1]}/video/{$match[2]}",
                'embed_url' => "https://www.tiktok.com/player/v1/{$match[2]}",
                'provider' => 'TikTok',
            ];
        }

        if (in_array($host, ['facebook.com', 'www.facebook.com', 'm.facebook.com'], true)) {
            $id = $query['v'] ?? null;
            if (preg_match('~^/(reel|(?:[A-Za-z0-9._-]{1,100}/)?videos)/([0-9]{1,24})/?$~D', $path, $match)) {
                $source = "https://www.facebook.com/{$match[1]}/{$match[2]}/";
            } elseif (in_array($path, ['/watch', '/watch/', '/video.php'], true)
                && is_string($id) && preg_match('/^[0-9]{1,24}$/D', $id)) {
                $source = "https://www.facebook.com/watch/?v={$id}";
            } else {
                return null;
            }

            return [
                'url' => $source,
                'embed_url' => 'https://www.facebook.com/plugins/video.php?href='.rawurlencode($source).'&show_text=false',
                'provider' => 'Facebook',
            ];
        }

        return null;
    }
}
