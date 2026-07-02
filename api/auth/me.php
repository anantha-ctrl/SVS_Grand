<?php
require __DIR__ . '/../_bootstrap.php';
if (empty($_SESSION['admin_id'])) {
    json_out(['authenticated' => false]);
}
json_out(['authenticated' => true, 'user' => ['username' => $_SESSION['admin_username'] ?? '']]);
