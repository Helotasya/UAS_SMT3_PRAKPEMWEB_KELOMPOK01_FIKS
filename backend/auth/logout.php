<?php
include "../config/header.php";

session_unset();
session_destroy();

echo json_encode([
    "success" => true,
    "message" => "Logout berhasil"
]);
