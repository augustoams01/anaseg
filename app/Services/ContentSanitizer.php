<?php

namespace App\Services;

use HTMLPurifier;
use HTMLPurifier_Config;

class ContentSanitizer
{
    public function clean(?string $html): string
    {
        $cachePath = storage_path('app/htmlpurifier');

        if (! is_dir($cachePath)) {
            mkdir($cachePath, 0755, true);
        }

        $config = HTMLPurifier_Config::createDefault();
        $config->set('Cache.SerializerPath', $cachePath);
        $config->set('HTML.Allowed', 'p,br,strong,b,em,i,u,ul,ol,li,blockquote,a[href|title|target],h2,h3,h4,table,thead,tbody,tr,th,td,hr,img[src|alt|title|width|height]');
        $config->set('Attr.AllowedFrameTargets', ['_blank']);
        $config->set('URI.SafeIframeRegexp', null);
        $config->set('AutoFormat.AutoParagraph', true);
        $config->set('AutoFormat.RemoveEmpty', true);

        return (new HTMLPurifier($config))->purify($html ?? '');
    }
}