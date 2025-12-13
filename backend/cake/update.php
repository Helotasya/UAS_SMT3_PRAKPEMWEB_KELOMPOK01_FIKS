<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";
require_admin();

// Ambil data dari multipart/form-data (FormData)cd 
$id        = $_POST["id"] ?? null;
$name      = $_POST["name"] ?? "";
$price     = $_POST["price"] ?? "";
$old_image = $_POST["old_image"] ?? ""; 

if (!$id || $name === "" || $price === "") {
    echo json_encode([
        "success" => false,
        "message" => "ID, nama, dan harga wajib diisi"
    ]);
    exit;
}

// Default: pakai gambar lama
$newFileName = $old_image;

// Path upload
$uploadDir = __DIR__ . "/../uploads/";
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0777, true);
}


if (isset($_FILES["image"]) && $_FILES["image"]["error"] === UPLOAD_ERR_OK) {
    $tmpName      = $_FILES["image"]["tmp_name"];
    $originalName = $_FILES["image"]["name"];

    // Validasi extension sederhana
    $ext = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));
    $allowed = ["jpg", "jpeg", "png", "webp"];

    if (!in_array($ext, $allowed)) {
        echo json_encode([
            "success" => false,
            "message" => "Format gambar harus jpg/jpeg/png/webp"
        ]);
        exit;
    }


    $newFileName = "cake_" . time() . "_" . rand(1000, 9999) . "." . $ext;
    $destPath = $uploadDir . $newFileName;

    // Upload file baru
    if (!move_uploaded_file($tmpName, $destPath)) {
        echo json_encode([
            "success" => false,
            "message" => "Gagal upload gambar"
        ]);
        exit;
    }

    //hapus file lama untuk update data
    if (!empty($old_image)) {
        $oldPath = $uploadDir . $old_image;
        if (file_exists($oldPath)) {
            @unlink($oldPath);
        }
    }
}

$stmt = $conn->prepare("UPDATE cakes SET name=?, price=?, image=? WHERE id=?");
$stmt->bind_param("sssi", $name, $price, $newFileName, $id);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Data berhasil diperbarui",
        "data" => [
            "id" => $id,
            "name" => $name,
            "price" => $price,
            "image" => $newFileName
        ]
    ]);
} else {
    // Kalau update DB gagal dan tadi sempat upload file baru,
    // optional: hapus file baru biar gak jadi sampah.
    // (aktifkan kalau mau)
    /*
    if (isset($_FILES["image"]) && $_FILES["image"]["error"] === UPLOAD_ERR_OK && !empty($newFileName)) {
        $newPath = $uploadDir . $newFileName;
        if (file_exists($newPath)) @unlink($newPath);
    }
    */

    echo json_encode([
        "success" => false,
        "message" => "Gagal memperbarui data"
    ]);
}

$stmt->close();
?>
