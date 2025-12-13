<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";
require_admin();

// kalau ada parameter id => read by id
if (isset($_GET['id']) && $_GET['id'] != "") {
    $id = (int) $_GET['id'];

    if ($id <= 0) {
        echo json_encode([
            "success" => false,
            "message" => "ID tidak valid"
        ]);
        exit;
    }

    $query = "SELECT id, username, role, created_at FROM users WHERE id = $id";
    $result = mysqli_query($conn, $query);

    if ($result && mysqli_num_rows($result) > 0) {
        $user = mysqli_fetch_assoc($result);

        echo json_encode([
            "success" => true,
            "message" => "Data user ditemukan",
            "data" => $user
        ]);
    } else {
        echo json_encode([
            "success" => false,
            "message" => "User tidak ditemukan"
        ]);
    }
    exit;
}

// kalau tidak ada id => read all (entire)
$query = "SELECT id, username, role, created_at FROM users ORDER BY id DESC";
$result = mysqli_query($conn, $query);

if ($result) {
    $data = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }

    echo json_encode([
        "success" => true,
        "message" => "Berhasil ambil semua data user",
        "data" => $data
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Gagal ambil data user"
    ]);
}
?>
