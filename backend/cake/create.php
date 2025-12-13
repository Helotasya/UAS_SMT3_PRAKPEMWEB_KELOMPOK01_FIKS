<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";
require_admin();

$name = $_POST['name'] ?? "";
$price = $_POST['price'] ?? "";

if ($name === "" || $price === "") {
    echo json_encode([
        "success" => false,
        "message" => "Nama dan harga wajib diisi"
    ]);
    exit;
}

$filename = null;

if (!empty($_FILES['image']['name'])) {
    $filename = time() . "_" . $_FILES['image']['name'];
    move_uploaded_file($_FILES['image']['tmp_name'], "../uploads/" . $filename);
}

$query = "INSERT INTO cakes (name, price, image) 
          VALUES ('$name', '$price', '$filename')";

if (mysqli_query($conn, $query)) {
    echo json_encode([
        "success" => true,
        "message" => "Data berhasil ditambahkan",
        "data" => [
            "id" => mysqli_insert_id($conn),
            "name" => $name,
            "price" => $price,
            "image" => $filename
        ]
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Gagal menambahkan data"
    ]);
}
?>
