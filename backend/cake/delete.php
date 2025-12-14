<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";
require_admin();

// Ambil data dari multipart/form-data (FormData)
$id = $_POST["id"] ?? null;

if (!$id) {
    echo json_encode([
        "success" => false,
        "message" => "ID wajib diisi"
    ]);
    exit;
}

$query = "DELETE FROM cakes WHERE id=$id";

if (mysqli_query($conn, $query)) {
    echo json_encode([
        "success" => true,
        "message" => "Data berhasil dihapus"
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Gagal menghapus data"
    ]);
}
?>
