<?php
require __DIR__ . '/../_bootstrap.php';
require_method('POST');

$in = body_json();
$username = trim($in['username'] ?? '');
$password = (string) ($in['password'] ?? '');

if ($username === '' || $password === '') {
    json_out(['error' => 'Username and password are required.'], 400);
}

$st = db()->prepare('SELECT id, username, password_hash FROM admin_users WHERE username = ?');
$st->execute([$username]);
$user = $st->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    json_out(['error' => 'Invalid username or password.'], 401);
}

session_regenerate_id(true);
$_SESSION['admin_id'] = (int) $user['id'];
$_SESSION['admin_username'] = $user['username'];

json_out(['ok' => true, 'user' => ['username' => $user['username']]]);
