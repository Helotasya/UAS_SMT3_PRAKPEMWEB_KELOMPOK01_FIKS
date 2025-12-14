<?php
// router.php

$path = parse_url($_SERVER["REQUEST_URI"], PHP_URL_PATH);
$fullPath = __DIR__ . $path;

// Handle static files explicitly to add CORS headers
// The built-in PHP server does not add CORS headers to static files automatically
if (file_exists($fullPath) && !is_dir($fullPath)) {
    $ext = strtolower(pathinfo($fullPath, PATHINFO_EXTENSION));
    $staticExts = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'css', 'js', 'svg'];

    if (in_array($ext, $staticExts)) {
        // Define allowed origins
        $allowed_origins = [
            'http://localhost:5173',
            'http://localhost:5174',
            'http://127.0.0.1:5173',
        ];

        $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

        // Add CORS Headers
        if (in_array($origin, $allowed_origins)) {
            header("Access-Control-Allow-Origin: $origin");
        } else {
            header("Access-Control-Allow-Origin: *");
        }

        header("Access-Control-Allow-Credentials: true");
        header("Access-Control-Allow-Methods: GET, OPTIONS"); // Static files only need GET/OPTIONS

        // Context-Type
        $mimes = [
            'jpg' => 'image/jpeg',
            'jpeg' => 'image/jpeg',
            'png' => 'image/png',
            'gif' => 'image/gif',
            'webp' => 'image/webp',
            'css' => 'text/css',
            'js' => 'application/javascript',
            'svg' => 'image/svg+xml',
        ];

        $mime = $mimes[$ext] ?? mime_content_type($fullPath);
        header("Content-Type: $mime");

        readfile($fullPath);
        exit;
    }
}

// Return false ensures the built-in server handles standard PHP files and directories
// This way, your existing header.php logic inside PHP files will still work for API requests
return false;
?>