<?php
/**
 * Shared bootstrap: config, CORS (dev), session, PDO, JSON helpers.
 * Every endpoint starts with: require __DIR__ . '/_bootstrap.php';
 */
error_reporting(E_ALL);
ini_set('display_errors', '0'); // never leak PHP errors into JSON responses

$__configFile = __DIR__ . '/config.php';
if (!file_exists($__configFile)) {
    header('Content-Type: application/json; charset=utf-8');
    http_response_code(500);
    echo json_encode(['error' => 'Missing api/config.php — copy config.sample.php to config.php.']);
    exit;
}
$config = require $__configFile;
$GLOBALS['cfg'] = $config;

// --- CORS (only needed if the frontend is on a different origin during dev) ---
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && $origin === ($config['app']['cors_origin'] ?? '')) {
    header("Access-Control-Allow-Origin: $origin");
    header('Access-Control-Allow-Credentials: true');
    header('Access-Control-Allow-Headers: Content-Type');
    header('Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS');
}
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'OPTIONS') {
    http_response_code(204);
    exit;
}

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

session_name($config['app']['session_name'] ?? 'svsgrand_admin');
session_start();

/** Lazy PDO singleton. */
function db(): PDO
{
    static $pdo = null;
    if ($pdo instanceof PDO) return $pdo;
    $d = $GLOBALS['cfg']['db'];
    $dsn = "mysql:host={$d['host']};dbname={$d['name']};charset={$d['charset']}";
    try {
        $pdo = new PDO($dsn, $d['user'], $d['pass'], [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    } catch (Throwable $e) {
        json_out(['error' => 'Database connection failed. Check api/config.php and that MySQL is running.'], 500);
    }
    return $pdo;
}

function json_out($data, int $code = 200): void
{
    http_response_code($code);
    echo json_encode($data);
    exit;
}

function body_json(): array
{
    $raw = file_get_contents('php://input');
    $data = json_decode($raw ?: '', true);
    return is_array($data) ? $data : [];
}

function require_admin(): void
{
    if (empty($_SESSION['admin_id'])) {
        json_out(['error' => 'Unauthorized'], 401);
    }
}

function require_method(string $method): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== $method) {
        json_out(['error' => 'Method not allowed'], 405);
    }
}

function setting_get(string $key, $default = null)
{
    $st = db()->prepare('SELECT v FROM settings WHERE k = ?');
    $st->execute([$key]);
    $val = $st->fetchColumn();
    return $val === false ? $default : $val;
}

function setting_set(string $key, string $value): void
{
    $st = db()->prepare(
        'INSERT INTO settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)'
    );
    $st->execute([$key, $value]);
}
