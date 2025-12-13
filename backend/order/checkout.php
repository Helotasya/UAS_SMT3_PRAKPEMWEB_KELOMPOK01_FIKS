<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";

require_login();

$user_id = (int) $_SESSION['user']['id'];

// ambil cart
$qCart = "
SELECT ci.cake_id, ci.quantity, c.price
FROM cart_items ci
JOIN cakes c ON c.id = ci.cake_id
WHERE ci.user_id = $user_id
";
$res = mysqli_query($conn, $qCart);

if (mysqli_num_rows($res) === 0) {
    echo json_encode(["success" => false, "message" => "Cart kosong"]);
    exit;
}

$total = 0;
$items = [];

while ($r = mysqli_fetch_assoc($res)) {
    $sub = $r['price'] * $r['quantity'];
    $total += $sub;
    $items[] = [
        "cake_id" => $r['cake_id'],
        "price" => $r['price'],
        "quantity" => $r['quantity'],
        "subtotal" => $sub
    ];
}

// buat order dengan status paid (langsung sukses)
mysqli_query(
    $conn,
    "INSERT INTO orders (user_id,total_price,status)
   VALUES ($user_id,$total,'paid')"
);
$order_id = mysqli_insert_id($conn);

// order items
foreach ($items as $i) {
    mysqli_query($conn, "
      INSERT INTO order_items (order_id,cake_id,price,quantity,subtotal)
      VALUES ($order_id,{$i['cake_id']},{$i['price']},{$i['quantity']},{$i['subtotal']})
    ");
}

// kosongkan cart
mysqli_query($conn, "DELETE FROM cart_items WHERE user_id=$user_id");

echo json_encode([
    "success" => true,
    "message" => "Checkout berhasil",
    "order_id" => $order_id,
    "total" => $total
]);
