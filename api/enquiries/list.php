<?php
require __DIR__ . '/../_bootstrap.php';
require_admin();

$st = db()->query(
    'SELECT id, name, phone, email, message, created_at
     FROM enquiries ORDER BY created_at DESC, id DESC LIMIT 200'
);

json_out(['enquiries' => $st->fetchAll()]);
