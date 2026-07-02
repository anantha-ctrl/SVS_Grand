<?php
require __DIR__ . '/../_bootstrap.php';
require_admin();
require_method('POST');

$app = $GLOBALS['cfg']['app'];

$section  = $_POST['section'] ?? '';
$slot     = $_POST['slot'] ?? null;          // required for home/facilities
$alt      = trim($_POST['alt'] ?? '');
$category = trim($_POST['category'] ?? '');

if (!in_array($section, ['home', 'facilities', 'gallery'], true)) {
    json_out(['error' => 'Invalid section.'], 400);
}
if ($section !== 'gallery' && empty($slot)) {
    json_out(['error' => 'A slot is required for this section.'], 400);
}
if (empty($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) {
    json_out(['error' => 'No file uploaded (or upload error).'], 400);
}

$file = $_FILES['file'];
if ($file['size'] > $app['max_upload_bytes']) {
    json_out(['error' => 'File too large (max ' . round($app['max_upload_bytes'] / 1048576) . ' MB).'], 400);
}

$finfo = new finfo(FILEINFO_MIME_TYPE);
$mime  = $finfo->file($file['tmp_name']);
if (!in_array($mime, $app['allowed_mime'], true)) {
    json_out(['error' => 'Only JP, PNG, WEBP or AVIF images are allowed.'], 400);
}

$ext = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/avif' => 'avif'][$mime];
if (!is_dir($app['upload_dir'])) {
    @mkdir($app['upload_dir'], 0775, true);
}
$fname = $section . '-' . bin2hex(random_bytes(8)) . '-' . time() . '.' . $ext;
$dest  = rtrim($app['upload_dir'], '/\\') . DIRECTORY_SEPARATOR . $fname;

if (!move_uploaded_file($file['tmp_name'], $dest)) {
    json_out(['error' => 'Failed to save the uploaded file (check folder permissions).'], 500);
}

$url = rtrim($app['upload_url'], '/') . '/' . $fname;
$pdo = db();

if ($section === 'gallery') {
    // append to the end of the gallery order
    $max = (int) $pdo->query('SELECT COALESCE(MAX(sort_order), 0) FROM site_images WHERE section = "gallery"')->fetchColumn();
    $st = $pdo->prepare(
        'INSERT INTO site_images (section, url, alt, category, sort_order) VALUES ("gallery", ?, ?, ?, ?)'
    );
    $st->execute([$url, $alt, $category ?: 'All', $max + 1]);
    $id = (int) $pdo->lastInsertId();
} else {
    // home/facilities: one active image per slot → replace (delete old file + row)
    $old = $pdo->prepare('SELECT id, url FROM site_images WHERE section = ? AND slot = ?');
    $old->execute([$section, $slot]);
    foreach ($old->fetchAll() as $row) {
        delete_upload_file($row['url'], $app);
    }
    $pdo->prepare('DELETE FROM site_images WHERE section = ? AND slot = ?')->execute([$section, $slot]);

    $st = $pdo->prepare(
        'INSERT INTO site_images (section, slot, url, alt) VALUES (?, ?, ?, ?)'
    );
    $st->execute([$section, $slot, $url, $alt]);
    $id = (int) $pdo->lastInsertId();
}

json_out(['ok' => true, 'id' => $id, 'url' => $url]);

/** Remove a previously-uploaded file from disk (best effort). */
function delete_upload_file(string $url, array $app): void
{
    $base = rtrim($app['upload_url'], '/');
    if (strpos($url, $base . '/') === 0) {
        $path = rtrim($app['upload_dir'], '/\\') . DIRECTORY_SEPARATOR . basename($url);
        if (is_file($path)) @unlink($path);
    }
}
