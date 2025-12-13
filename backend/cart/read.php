<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";

require_login();

$user_id = (int)$_SESSION['user']['id'];

$q = "
SELECT 
  ci.id AS cart_item_id,
  c.name,
  c.price,
  c.image,
  ci.quantity,
  (c.price * ci.quantity) AS subtotal
FROM cart_items ci
JOIN cakes c ON c.id = ci.cake_id
WHERE ci.user_id = $user_id
";

$res = mysqli_query($conn, $q);
$data = [];
$total = 0;

while ($row = mysqli_fetch_assoc($res)) {
    $row['price'] = (int)$row['price'];
    $row['quantity'] = (int)$row['quantity'];
    $row['subtotal'] = (int)$row['subtotal'];
    $total += $row['subtotal'];
    $data[] = $row;
}

echo json_encode([
    "success"=>true,
    "data"=>$data,
    "total"=>$total
]);
