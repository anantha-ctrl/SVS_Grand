<?php
require __DIR__ . '/../_bootstrap.php';
require_admin();
require_method('POST');

// Expects { order: [id1, id2, id3, ...] } in the desired sequence.
$in = body_json();
$order = $in['order'] ?? [];
if (!is_array($order) || !$order) {
    json_out(['error' => 'Provide a non-empty order array.'], 400);
}

$pdo = db();
$pdo->beginTransaction();
$st = $pdo->prepare('UPDATE site_images SET sort_order = ? WHERE id = ?');
foreach (array_values($order) as $i => $id) {
    $st->execute([$i + 1, (int) $id]);
}
$pdo->commit();

json_out(['ok' => true]);
