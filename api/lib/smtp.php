<?php
/**
 * Minimal dependency-free SMTP client (AUTH LOGIN + STARTTLS/SSL).
 * Used as a fallback when PHPMailer/Composer isn't installed, so email
 * works on a plain XAMPP setup. Requires the openssl PHP extension.
 */

function smtp_mime_header(string $s): string
{
    // encode non-ASCII header values safely
    return preg_match('/[^\x20-\x7E]/', $s) ? '=?UTF-8?B?' . base64_encode($s) . '?=' : $s;
}

function smtp_send(array $smtp, string $to, string $subject, string $html, string $alt, ?string $replyTo = null, ?string $replyName = null): array
{
    $host = $smtp['host'];
    $port = (int) $smtp['port'];
    $secure = $smtp['secure']; // 'tls' | 'ssl'
    $prefix = $secure === 'ssl' ? 'ssl://' : 'tcp://';

    $errno = 0;
    $errstr = '';
    $ctx = stream_context_create(['ssl' => ['verify_peer' => false, 'verify_peer_name' => false]]);
    $fp = @stream_socket_client("$prefix$host:$port", $errno, $errstr, 20, STREAM_CLIENT_CONNECT, $ctx);
    if (!$fp) {
        return [false, "SMTP connect failed: $errstr ($errno)"];
    }
    stream_set_timeout($fp, 20);

    $read = function () use ($fp) {
        $data = '';
        while (($line = fgets($fp, 515)) !== false) {
            $data .= $line;
            if (strlen($line) >= 4 && $line[3] === ' ') break;
        }
        return $data;
    };
    $cmd = function ($c) use ($fp, $read) {
        fwrite($fp, $c . "\r\n");
        return $read();
    };
    $ok = fn($resp, $code) => strncmp($resp, (string) $code, 3) === 0;

    if (!$ok($read(), 220)) return [false, 'SMTP greeting failed'];
    $cmd('EHLO svsgrand.local');

    if ($secure === 'tls') {
        if (!$ok($cmd('STARTTLS'), 220)) return [false, 'STARTTLS refused'];
        $crypto = STREAM_CRYPTO_METHOD_TLS_CLIENT;
        if (defined('STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT')) $crypto |= STREAM_CRYPTO_METHOD_TLSv1_2_CLIENT;
        if (!@stream_socket_enable_crypto($fp, true, $crypto)) return [false, 'TLS negotiation failed'];
        $cmd('EHLO svsgrand.local');
    }

    if (!$ok($cmd('AUTH LOGIN'), 334)) return [false, 'AUTH LOGIN not accepted'];
    if (!$ok($cmd(base64_encode($smtp['user'])), 334)) return [false, 'SMTP username rejected'];
    if (!$ok($cmd(base64_encode($smtp['pass'])), 235)) return [false, 'SMTP auth failed (check user / app password)'];

    if (!$ok($cmd("MAIL FROM:<{$smtp['from_email']}>"), 250)) return [false, 'MAIL FROM rejected'];
    $rcpt = $cmd("RCPT TO:<$to>");
    if (!$ok($rcpt, 250) && !$ok($rcpt, 251)) return [false, "Recipient rejected: $to"];
    if (!$ok($cmd('DATA'), 354)) return [false, 'DATA not accepted'];

    $boundary = 'bnd_' . bin2hex(random_bytes(8));
    $h = 'From: ' . smtp_mime_header($smtp['from_name']) . " <{$smtp['from_email']}>\r\n";
    $h .= "To: <$to>\r\n";
    if ($replyTo) $h .= 'Reply-To: ' . ($replyName ? smtp_mime_header($replyName) . ' ' : '') . "<$replyTo>\r\n";
    $h .= 'Subject: ' . smtp_mime_header($subject) . "\r\n";
    $h .= "MIME-Version: 1.0\r\n";
    $h .= 'Date: ' . date('r') . "\r\n";
    $h .= "Content-Type: multipart/alternative; boundary=\"$boundary\"\r\n";

    $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n" . $alt . "\r\n";
    $body .= "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\n\r\n" . $html . "\r\n";
    $body .= "--$boundary--\r\n";

    // dot-stuffing per RFC 5321
    $data = preg_replace('/^\./m', '..', $h . "\r\n" . $body);
    fwrite($fp, $data . "\r\n.\r\n");

    if (!$ok($read(), 250)) return [false, 'Message not accepted by server'];
    $cmd('QUIT');
    fclose($fp);
    return [true, 'sent'];
}
