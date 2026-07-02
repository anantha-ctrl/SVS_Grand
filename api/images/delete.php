<?php
require __DIR__ . '/../_bootstrap.php';
require_admin();
require_method('POST');

$in = body_json();
$id = (int) ($in['id'] ?? 0);
if ($id <= 0) {
    json_out(['error' => 'Invalid id.'], 400);
}

$app = $GLOBALS['cfg']['app'];
$pdo = db();

$st = $pdo->prepare('SELECT url FROM site_images WHERE id = ?');
$st->execute([$id]);
$row = $st->fetch();
if (!$row) {
    json_out(['error' => 'Not found.'], 404);
}

// remove file from disk (best effort)
$base = rtrim($app['upload_url'], '/');
if (strpos($row['url'], $base . '/') === 0) {
    $path = rtrim($app['upload_dir'], '/\\') . DIRECTORY_SEPARATOR . basename($row['url']);
    if (is_file($path)) @unlink($path);
}

$pdo->prepare('DELETE FROM site_images WHERE id = ?')->execute([$id]);
json_out(['ok' => true]);
