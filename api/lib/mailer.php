<?php
/**
 * Sends the enquiry notification. Uses PHPMailer if it's installed via
 * Composer; otherwise falls back to the built-in native SMTP client, so
 * email works on a plain XAMPP install with just SMTP credentials set.
 */
require_once __DIR__ . '/smtp.php';

function send_enquiry_mail(array $data, string $toEmail): array
{
    $smtp = $GLOBALS['cfg']['smtp'];

    // Gmail shows App Passwords grouped with spaces ("abcd efgh ijkl mnop");
    // strip whitespace so a copy-paste with spaces still authenticates.
    $smtp['user'] = trim($smtp['user']);
    $smtp['pass'] = preg_replace('/\s+/', '', $smtp['pass']);

    if (empty($smtp['user']) || $smtp['user'] === 'youremail@gmail.com' || empty($smtp['pass']) || $smtp['pass'] === 'your-app-password') {
        return [false, 'SMTP is not configured yet — set smtp.user and smtp.pass (Gmail App Password) in api/config.php.'];
    }

    $name    = htmlspecialchars($data['name'] ?? '', ENT_QUOTES);
    $phone   = htmlspecialchars($data['phone'] ?? '', ENT_QUOTES);
    $email   = htmlspecialchars($data['email'] ?? '', ENT_QUOTES);
    $message = nl2br(htmlspecialchars($data['message'] ?? '', ENT_QUOTES));

    $html = "<div style='font-family:Arial,sans-serif;color:#0B1A38'>
        <h2 style='color:#1D50B5;margin:0 0 12px'>New enquiry — SVS Grand</h2>
        <table cellpadding='6' style='font-size:14px'>
          <tr><td><strong>Name</strong></td><td>{$name}</td></tr>
          <tr><td><strong>Phone</strong></td><td>{$phone}</td></tr>
          <tr><td><strong>Email</strong></td><td>{$email}</td></tr>
          <tr><td valign='top'><strong>Message</strong></td><td>{$message}</td></tr>
        </table>
        <p style='color:#888;font-size:12px;margin-top:16px'>Sent from the SVS Grand website contact form.</p>
      </div>";
    $alt = "New enquiry\nName: {$data['name']}\nPhone: {$data['phone']}\nEmail: {$data['email']}\n\n{$data['message']}";
    $subject = 'New enquiry from ' . ($data['name'] ?? 'website');

    // Prefer PHPMailer if available
    $autoload = __DIR__ . '/../vendor/autoload.php';
    if (file_exists($autoload)) {
        require_once $autoload;
        try {
            $mail = new \PHPMailer\PHPMailer\PHPMailer(true);
            $mail->isSMTP();
            $mail->Host = $smtp['host'];
            $mail->SMTPAuth = true;
            $mail->Username = $smtp['user'];
            $mail->Password = $smtp['pass'];
            $mail->SMTPSecure = $smtp['secure'] === 'ssl'
                ? \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS
                : \PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS;
            $mail->Port = (int) $smtp['port'];
            $mail->setFrom($smtp['from_email'], $smtp['from_name']);
            $mail->addAddress($toEmail);
            if (!empty($data['email'])) $mail->addReplyTo($data['email'], $data['name'] ?? '');
            $mail->isHTML(true);
            $mail->Subject = $subject;
            $mail->Body = $html;
            $mail->AltBody = $alt;
            $mail->send();
            return [true, 'sent'];
        } catch (\Throwable $e) {
            return [false, 'PHPMailer error: ' . $e->getMessage()];
        }
    }

    // Native fallback
    return smtp_send($smtp, $toEmail, $subject, $html, $alt, $data['email'] ?? null, $data['name'] ?? null);
}
