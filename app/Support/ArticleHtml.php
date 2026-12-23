<?php

namespace App\Support;

use DOMDocument;
use DOMElement;
use DOMNode;

/** Turns editor HTML into the article's stored form: a list of sanitized top-level blocks. */
class ArticleHtml
{
    private const ALLOWED = ['p', 'h2', 'h3', 'h4', 'strong', 'b', 'em', 'i', 'u', 's', 'blockquote', 'ul', 'ol', 'li', 'a', 'br', 'hr', 'img'];

    /** @return string[] */
    public static function blocks(string $input): array
    {
        // Plain text (no tags): one paragraph per line, as before.
        if (! str_contains($input, '<')) {
            return collect(preg_split('/\r\n|\r|\n/', $input))->map(fn ($p) => trim($p))->filter()->values()->all();
        }

        $dom = new DOMDocument;
        $dom->loadHTML('<?xml encoding="UTF-8"><div id="root">'.$input.'</div>', LIBXML_NOERROR | LIBXML_NOWARNING | LIBXML_HTML_NODEFDTD | LIBXML_HTML_NOIMPLIED);
        $root = $dom->getElementById('root');
        self::clean($root);

        $blocks = [];
        foreach ($root->childNodes as $node) {
            $html = trim($dom->saveHTML($node));
            if ($node instanceof DOMElement) {
                if (trim($node->textContent) === '' && ! in_array($node->nodeName, ['hr', 'img'], true) && ! $node->getElementsByTagName('img')->length) {
                    continue;
                }
            } elseif ($html === '') {
                continue;
            } else {
                $html = '<p>'.$html.'</p>';
            }
            $blocks[] = $html;
        }

        return $blocks;
    }

    /** Unwrap disallowed tags (drop script/style outright), strip attributes, keep only safe link targets. */
    private static function clean(DOMNode $node): void
    {
        foreach (iterator_to_array($node->childNodes) as $child) {
            if (! $child instanceof DOMElement) {
                continue;
            }
            $name = $child->nodeName;
            if (in_array($name, ['script', 'style', 'iframe', 'object', 'embed'], true)) {
                $node->removeChild($child);

                continue;
            }
            self::clean($child);

            if (! in_array($name, self::ALLOWED, true)) {
                while ($child->firstChild) {
                    $node->insertBefore($child->firstChild, $child);
                }
                $node->removeChild($child);

                continue;
            }

            $href = $name === 'a' ? $child->getAttribute('href') : '';
            $src = $name === 'img' ? $child->getAttribute('src') : '';
            $alt = $name === 'img' ? $child->getAttribute('alt') : '';
            $align = preg_match('/^text-align:\s*(left|center|right|justify);?$/', trim($child->getAttribute('style')), $m) ? $m[1] : null;
            foreach (iterator_to_array($child->attributes) as $attr) {
                $child->removeAttributeNode($attr);
            }
            if ($align && in_array($name, ['p', 'h2', 'h3', 'h4', 'blockquote'], true)) {
                $child->setAttribute('style', "text-align: {$align}");
            }
            if ($name === 'img') {
                // Own uploads come back from the editor as full URLs: store the host-independent path.
                if (preg_match('#^https?://([^/]+)(/storage/.+)$#i', $src, $u) && in_array($u[1], [parse_url(config('app.url'), PHP_URL_HOST), request()->getHost(), request()->getHttpHost()], true)) {
                    $src = $u[2];
                }
                if (preg_match('#^(https?://|/)#i', $src)) {
                    $child->setAttribute('src', $src);
                    $child->setAttribute('alt', $alt);
                } else {
                    $child->parentNode->removeChild($child);

                    continue;
                }
            }
            if ($name === 'a') {
                if (preg_match('#^(https?://|mailto:|/)#i', $href)) {
                    $child->setAttribute('href', $href);
                    $child->setAttribute('rel', 'noopener noreferrer');
                    $child->setAttribute('target', '_blank');
                }
            }
        }
    }
}
