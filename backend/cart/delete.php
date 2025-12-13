<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";

require_login();

$user_id = (int)$_SESSION['user']['id'];
$cart_id = (int)($_POST['cart_item_id'] ?? 0);

mysqli_query($conn,
  "DELETE FROM cart_items WHERE id=$cart_id AND user_id=$user_id"
);

echo json_encode(["success"=>true,"message"=>"Item dihapus"]);
