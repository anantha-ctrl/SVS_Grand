<?php
require __DIR__ . '/../_bootstrap.php';
require_admin();

json_out([
    'notify_email'     => setting_get('notify_email', $GLOBALS['cfg']['notify_email'] ?? ''),
    'contact_address'  => setting_get('contact_address', ''),
    'contact_phone'    => setting_get('contact_phone', ''),
    'contact_email'    => setting_get('contact_email', ''),
    'contact_whatsapp' => setting_get('contact_whatsapp', ''),
]);
