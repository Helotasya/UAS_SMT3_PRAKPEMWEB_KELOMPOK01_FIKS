<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";

require_admin();

$res = mysqli_query($conn,"
SELECT o.id,u.username,o.total_price,o.status,o.created_at
FROM orders o
JOIN users u ON u.id=o.user_id
ORDER BY o.id DESC
");

$data=[];
while($r=mysqli_fetch_assoc($res)) $data[]=$r;

echo json_encode(["success"=>true,"data"=>$data]);
