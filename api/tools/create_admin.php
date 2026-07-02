<?php
/**
 * One-time admin creator.
 * Usage (browser or CLI):
 *   http://localhost:8010/api/tools/create_admin.php?u=admin&p=YourStrongPassword
 *
 * For safety this ONLY works while no admin exists yet. Once an admin is
 * created it refuses to run again — delete this file after setup.
 */
require __DIR__ . '/../_bootstrap.php';

$count = (int) db()->query('SELECT COUNT(*) FROM admin_users')->fetchColumn();
if ($count > 0) {
    json_out(['error' => 'An admin already exists. Delete this file (api/tools/create_admin.php).'], 403);
}

$u = trim($_GET['u'] ?? $_POST['u'] ?? '');
$p = (string) ($_GET['p'] ?? $_POST['p'] ?? '');

if ($u === '' || strlen($p) < 6) {
    json_out(['error' => 'Provide ?u=username&p=password (password min 6 chars).'], 400);
}

$hash = password_hash($p, PASSWORD_DEFAULT);
$st = db()->prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)');
$st->execute([$u, $hash]);

json_out(['ok' => true, 'message' => "Admin '$u' created. Now DELETE api/tools/create_admin.php."]);
