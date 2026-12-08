<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

$estacao = isset($_GET['id']) ? $_GET['id'] : null;

if (!$estacao) {
    http_response_code(400);
    echo json_encode(['erro' => 'ID da estação não informado']);
    exit;
}

$url = "http://127.0.0.1:3300/clima/api/estacao/" . urlencode($estacao);

$ch = curl_init($url);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 10);
$response = curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

http_response_code($httpCode);
header('Content-Type: application/json');
echo $response;
?>
