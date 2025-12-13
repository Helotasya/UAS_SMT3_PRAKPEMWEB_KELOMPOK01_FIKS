<?php
include "../config/header.php";
include "../config/db.php";

$cake_id = (int)($_GET['cake_id'] ?? 0);

if ($cake_id <= 0) {
    echo json_encode([
        "success" => false,
        "message" => "cake_id wajib diisi"
    ]);
    exit;
}

$query = "SELECT * FROM cakes WHERE id = $cake_id LIMIT 1";
$result = mysqli_query($conn, $query);

if ($result && mysqli_num_rows($result) > 0) {
    $cake = mysqli_fetch_assoc($result);

    echo json_encode([
        "success" => true,
        "data" => $cake
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Data cake tidak ditemukan"
    ]);
}
?>
