<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function reply(int $status, array $body): void
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    reply(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

// Accept submissions only from this site
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== ($_SERVER['HTTP_HOST'] ?? '')) {
    reply(403, ['ok' => false, 'error' => 'forbidden']);
}

// Honeypot: bots fill the hidden field, so pretend success and stop
if (!empty($_POST['_gotcha'])) {
    reply(200, ['ok' => true]);
}

$name    = trim((string)($_POST['name'] ?? ''));
$email   = trim((string)($_POST['email'] ?? ''));
$message = trim((string)($_POST['message'] ?? ''));
$consent = isset($_POST['consent']);

// Server-side validation: never trust the client alone
$errors = [];
if ($name === '' || mb_strlen($name) > 100) {
    $errors[] = 'name';
}
if ($email === '' || mb_strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email';
}
$len = mb_strlen($message);
if ($len < 10 || $len > 2000) {
    $errors[] = 'message';
}
if (!$consent) {
    $errors[] = 'consent';
}
if ($errors) {
    reply(422, ['ok' => false, 'error' => 'validation', 'fields' => $errors]);
}

// Remove line breaks from the name
$name = str_replace(["\r", "\n"], ' ', $name);

$cfg = require __DIR__ . '/config.php';

try {
    $pdo = new PDO(
        sprintf('mysql:host=%s;port=%d;dbname=%s;charset=utf8mb4', $cfg['db_host'], $cfg['db_port'], $cfg['db_name']),
        $cfg['db_user'],
        $cfg['db_pass'],
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]
    );

    $stmt = $pdo->prepare('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)');
    $stmt->execute([$name, $email, $message]);
} catch (Throwable $e) {
    // Details go to the server log, not to the visitor
    error_log('contact.php: ' . $e->getMessage());
    reply(500, ['ok' => false, 'error' => 'database']);
}

reply(200, ['ok' => true]);