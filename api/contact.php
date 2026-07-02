<?php
/** Public contact form → stores enquiry + emails the business inbox. */
require __DIR__ . '/_bootstrap.php';
require_once __DIR__ . '/lib/mailer.php';
require_method('POST');

$in = body_json();
$name    = trim($in['name'] ?? '');
$phone   = trim($in['phone'] ?? '');
$email   = trim($in['email'] ?? '');
$message = trim($in['message'] ?? '');

// server-side validation (mirrors the frontend)
$errors = [];
if ($name === '') $errors[] = 'name';
if (!preg_match('/^[+\d][\d\s-]{7,}$/', $phone)) $errors[] = 'phone';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'email';
if (mb_strlen($message) < 10) $errors[] = 'message';
if ($errors) {
    json_out(['error' => 'Please check the highlighted fields.', 'fields' => $errors], 422);
}

// store a copy
try {
    $st = db()->prepare(
        'INSERT INTO enquiries (name, phone, email, message, ip) VALUES (?, ?, ?, ?, ?)'
    );
    $st->execute([$name, $phone, $email, $message, $_SERVER['REMOTE_ADDR'] ?? '']);
} catch (Throwable $e) {
    // don't fail the whole request if storage hiccups; still try to email
}

$to = setting_get('notify_email', $GLOBALS['cfg']['notify_email'] ?? '');
if (!$to) {
    json_out(['error' => 'Notification email is not configured.'], 500);
}

[$sent, $info] = send_enquiry_mail(compact('name', 'phone', 'email', 'message'), $to);

if (!$sent) {
    // enquiry is saved in DB even if email fails — surface a friendly error
    json_out(['error' => 'We saved your enquiry but email delivery failed. Please call or WhatsApp us.', 'detail' => $info], 502);
}

json_out(['ok' => true, 'message' => 'Thank you — we’ll get back to you soon.']);
