<?php
require __DIR__ . '/../_bootstrap.php';
require_admin();
require_method('POST');

$in = body_json();

// Whitelisted, editable settings.
$allowed = ['notify_email', 'contact_address', 'contact_phone', 'contact_email', 'contact_whatsapp'];

foreach ($allowed as $key) {
    if (!array_key_exists($key, $in)) continue;
    $val = trim((string) $in[$key]);

    if (($key === 'notify_email' || $key === 'contact_email') && $val !== '' && !filter_var($val, FILTER_VALIDATE_EMAIL)) {
        json_out(['error' => "Enter a valid email for $key."], 400);
    }
    if ($key === 'contact_whatsapp') {
        $val = preg_replace('/\D+/', '', $val); // digits only
    }
    setting_set($key, $val);
}

json_out(['ok' => true]);
