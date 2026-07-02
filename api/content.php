<?php
/**
 * Public content feed — powers live image updates on the site.
 * Returns only what the admin has set; the frontend merges these
 * over its built-in defaults, so the site works even if empty.
 */
require __DIR__ . '/_bootstrap.php';

$pdo = db();

// home + facilities → { slot: url }
$images = [];
$st = $pdo->query(
    "SELECT slot, url FROM site_images
     WHERE section IN ('home','facilities') AND is_active = 1 AND slot IS NOT NULL
     ORDER BY id DESC"
);
foreach ($st->fetchAll() as $r) {
    if (!isset($images[$r['slot']])) {
        $images[$r['slot']] = $r['url'];
    }
}

// gallery → ordered list
$gallery = [];
$g = $pdo->query(
    "SELECT url, alt, category FROM site_images
     WHERE section = 'gallery' AND is_active = 1
     ORDER BY sort_order ASC, id ASC"
);
foreach ($g->fetchAll() as $r) {
    $gallery[] = [
        'src'      => $r['url'],
        'alt'      => $r['alt'] ?: 'SVS Grand',
        'category' => $r['category'] ?: 'All',
    ];
}

// editable contact details (only non-empty overrides)
$contact = [];
foreach ([
    'address'  => 'contact_address',
    'phone'    => 'contact_phone',
    'email'    => 'contact_email',
    'whatsapp' => 'contact_whatsapp',
] as $out => $key) {
    $v = trim((string) setting_get($key, ''));
    if ($v !== '') $contact[$out] = $v;
}

// cache lightly; content changes are infrequent
header('Cache-Control: public, max-age=30');
json_out(['images' => (object) $images, 'gallery' => $gallery, 'contact' => (object) $contact]);
