<?php
/**
 * SVS GRAND — backend configuration.
 * Copy this file to `config.php` and fill in real values.
 * `config.php` is git-ignored and must NEVER be committed.
 */
return [
    // MySQL (create the DB from api/schema.sql, e.g. via MySQL Workbench)
    'db' => [
        'host'    => '127.0.0.1',
        'name'    => 'svs_grand',
        'user'    => 'root',
        'pass'    => 'anantha',          // XAMPP default root password is empty
        'charset' => 'utf8mb4',
    ],

    // SMTP for the contact-form mailer (PHPMailer).
    // For Gmail: enable 2FA, create an App Password, use it as 'pass'.
    'smtp' => [
        'host'       => 'smtp.gmail.com',
        'port'       => 587,
        'secure'     => 'tls',           // 'tls' (587) or 'ssl' (465)
        'user'       => 'youremail@gmail.com',
        'pass'       => 'your-app-password',
        'from_email' => 'youremail@gmail.com',
        'from_name'  => 'SVS Grand Website',
    ],

    // Fallback notify address (also editable in the admin Settings tab).
    'notify_email' => 'owner@svsgrand.com',

    'app' => [
        'session_name'     => 'svsgrand_admin',
        'cors_origin'      => 'http://localhost:5173', // Vite dev origin (dev only)
        'upload_dir'       => __DIR__ . '/../uploads',
        'upload_url'       => '/uploads',              // set to '/SubFolder/uploads' if deployed in a subfolder
        'max_upload_bytes' => 8 * 1024 * 1024,         // 8 MB
        'allowed_mime'     => ['image/jpeg', 'image/png', 'image/webp', 'image/avif'],
    ],
];
