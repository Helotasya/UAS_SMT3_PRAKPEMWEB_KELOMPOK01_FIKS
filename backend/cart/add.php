<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";

require_login();

$user_id = (int)$_SESSION['user']['id'];
$cake_id = (int)($_POST['cake_id'] ?? 0);
$qty     = (int)($_POST['quantity'] ?? 1);

if ($cake_id <= 0) {
    echo json_encode(["success"=>false,"message"=>"cake_id wajib"]);
    exit;
}
if ($qty <= 0) $qty = 1;

// cek cake
$cekCake = mysqli_query($conn, "SELECT id FROM cakes WHERE id=$cake_id");
if (mysqli_num_rows($cekCake) === 0) {
    echo json_encode(["success"=>false,"message"=>"Cake tidak ditemukan"]);
    exit;
}

// cek cart
$cek = mysqli_query($conn,
    "SELECT id FROM cart_items WHERE user_id=$user_id AND cake_id=$cake_id"
);

if (mysqli_num_rows($cek) > 0) {
    mysqli_query($conn,
        "UPDATE cart_items SET quantity = quantity + $qty
         WHERE user_id=$user_id AND cake_id=$cake_id"
    );
    echo json_encode(["success"=>true,"message"=>"Quantity cart ditambah"]);
} else {
    mysqli_query($conn,
        "INSERT INTO cart_items (user_id,cake_id,quantity)
         VALUES ($user_id,$cake_id,$qty)"
    );
    echo json_encode(["success"=>true,"message"=>"Item masuk cart"]);
}
