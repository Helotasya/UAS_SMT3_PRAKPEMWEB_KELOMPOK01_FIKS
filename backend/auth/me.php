<?php
include "../config/header.php";
include "../config/auth.php";

require_login();

echo json_encode([
    "success" => true,
    "data" => $_SESSION['user']
]);
