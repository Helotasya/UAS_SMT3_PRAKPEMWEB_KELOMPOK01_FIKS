<?php
include "../config/header.php";
include "../config/auth.php";
require_admin();

if (!isset($_GET['file']) || empty($_GET['file'])) {
    echo json_encode([
        "success" => false,
        "message" => "Parameter file wajib diisi"
    ]);
    exit;
}

$file = basename($_GET['file']); 
$filepath = "../uploads/" . $file;

if (!file_exists($filepath)) {
    echo json_encode([
        "success" => false,
        "message" => "File tidak ditemukan"
    ]);
    exit;
}

header("Content-Type: application/octet-stream");
header("Content-Disposition: attachment; filename=\"$file\"");
header("Content-Length: " . filesize($filepath));

ob_clean();
flush();

readfile($filepath);
exit;
?>
