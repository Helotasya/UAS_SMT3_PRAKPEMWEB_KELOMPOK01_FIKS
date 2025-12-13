<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";
require_admin();

$id = (int)($_POST['id'] ?? 0);

if ($id <= 0) {
    echo json_encode(["success" => false, "message" => "ID wajib diisi"]);
    exit;
}

$query = "DELETE FROM users WHERE id = $id";

if (mysqli_query($conn, $query)) {
    if (mysqli_affected_rows($conn) > 0) {
        echo json_encode(["success" => true, "message" => "User berhasil dihapus"]);
    } else {
        echo json_encode(["success" => false, "message" => "User tidak ditemukan"]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Gagal menghapus user"]);
}
?>
