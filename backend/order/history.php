<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";

require_login();

$user_id = (int)$_SESSION['user']['id'];

$res = mysqli_query($conn,
  "SELECT id,total_price,status,created_at
   FROM orders WHERE user_id=$user_id
   ORDER BY id DESC"
);

$data=[];
while($r=mysqli_fetch_assoc($res)) $data[]=$r;

echo json_encode(["success"=>true,"data"=>$data]);
