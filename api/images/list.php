<?php
require __DIR__ . '/../_bootstrap.php';
require_admin();

$section = $_GET['section'] ?? '';
$allowed = ['home', 'facilities', 'gallery'];
if (!in_array($section, $allowed, true)) {
    json_out(['error' => 'Invalid section.'], 400);
}

$st = db()->prepare(
    'SELECT id, section, slot, url, alt, category, sort_order, is_active
     FROM site_images WHERE section = ? ORDER BY sort_order ASC, id ASC'
);
$st->execute([$section]);

json_out(['images' => $st->fetchAll()]);
