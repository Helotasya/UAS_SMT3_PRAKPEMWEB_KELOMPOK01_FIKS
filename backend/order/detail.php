<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";

require_login();

$order_id = (int)($_GET['order_id'] ?? 0);
$user_id  = (int)$_SESSION['user']['id'];

$res = mysqli_query($conn,"
SELECT 
  oi.cake_id,
  c.name,
  oi.price,
  oi.quantity,
  oi.subtotal
FROM order_items oi
JOIN cakes c ON c.id=oi.cake_id
JOIN orders o ON o.id=oi.order_id
WHERE oi.order_id=$order_id AND o.user_id=$user_id
");

$data=[];
while($r=mysqli_fetch_assoc($res)) $data[]=$r;

echo json_encode(["success"=>true,"data"=>$data]);
