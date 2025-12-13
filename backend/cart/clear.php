<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";

require_login();

$user_id = (int)$_SESSION['user']['id'];

mysqli_query($conn,"DELETE FROM cart_items WHERE user_id=$user_id");

echo json_encode(["success"=>true,"message"=>"Cart dikosongkan"]);
