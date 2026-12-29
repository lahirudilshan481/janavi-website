<?php
/* Contact form: emails each enquiry. Change these two lines if the addresses change. */
$to   = 'info@janavient.com';
$from = 'website@janavieng.com'; // create this mailbox in cPanel > Email Accounts

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function done($code, $ok) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') done(405, false);
if (trim($_POST['website'] ?? '') !== '') done(200, true); // hidden field: only bots fill it in

$line = fn($k, $n = 200) => mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)($_POST[$k] ?? '')) ?? ''), 0, $n);
$name = $line('name'); $email = $line('email'); $need = $line('need');
$msg  = mb_substr(trim(str_replace("\0", '', (string)($_POST['msg'] ?? ''))), 0, 6000);
if ($name === '' || $msg === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) done(422, false);

/* at most 5 enquiries an hour from one address */
$log  = sys_get_temp_dir() . '/janavi-' . hash('sha256', $_SERVER['REMOTE_ADDR'] ?? '');
$past = array_filter(is_file($log) ? file($log, FILE_IGNORE_NEW_LINES) : [], fn($t) => (int)$t > time() - 3600);
if (count($past) >= 5) done(429, false);

$body = "Name: $name\nEmail: $email\nPhone: {$line('phone')}\nLocation: {$line('place')}\nService: $need\nStage: {$line('stage')}\n\n$msg\n";
$head = ['From' => "Janavi website <$from>", 'Reply-To' => $email, 'MIME-Version' => '1.0', 'Content-Type' => 'text/plain; charset=UTF-8', 'Content-Transfer-Encoding' => '8bit'];
$sent = mail($to, '=?UTF-8?B?' . base64_encode("Website enquiry: $need") . '?=', $body, $head, '-f' . $from);
if (!$sent) done(500, false);
@file_put_contents($log, implode("\n", array_merge($past, [time()])), LOCK_EX);
done(200, true);
