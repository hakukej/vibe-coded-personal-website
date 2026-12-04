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

// Remove line breaks from the name so it cannot inject extra lines
$name = str_replace(["\r", "\n"], ' ', $name);

$config = require __DIR__ . '/config.php';
$token  = $config['telegram_bot_token'] ?? '';
$chatId = $config['telegram_chat_id'] ?? '';
if ($token === '' || str_contains($token, 'PASTE')) {
    reply(500, ['ok' => false, 'error' => 'not_configured']);
}

// Plain text, no parse_mode: nothing in the message can break the formatting
$text = "New message from the website\n\nName: {$name}\nEmail: {$email}\n\n{$message}";
$text = mb_substr($text, 0, 4000);

$ch = curl_init("https://api.telegram.org/bot{$token}/sendMessage");
curl_setopt_array($ch, [
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => [
        'chat_id'                  => $chatId,
        'text'                     => $text,
        'disable_web_page_preview' => 'true',
    ],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 10,
]);
$result = curl_exec($ch);
$status = (int)curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($result === false || $status !== 200) {
    reply(502, ['ok' => false, 'error' => 'telegram']);
}

reply(200, ['ok' => true]);