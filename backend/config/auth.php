<?php

function require_login() {
    if(!isset($_SESSION['user'])){
        http_response_code(401);
        echo json_encode([
            'error' => 'Unauthorized',
            'message'=> 'Silakan Login atau Buat Akun Terlebih Dahulu',
            ]);
        exit();
    }
}

function require_admin() {
    require_login();
    if (($_SESSION['user']['role'] ?? '') !== 'admin') {
        http_response_code(403);
        echo json_encode([
            "success" => false,
            "message" => "Akses ditolak: khusus admin"
        ]);
        exit;
    }
}

function current_user() {
    return $_SESSION['user'] ?? null;
}