<?php
include "../config/header.php";
include "../config/db.php";

$username = trim($_POST['username'] ?? "");
$password = $_POST['password'] ?? "";

if ($username === "" || $password === "") {
    echo json_encode(["success" => false, "message" => "Username dan password wajib diisi"]);
    exit;
}

$usernameEsc = mysqli_real_escape_string($conn, $username);

$q = "SELECT id, username, password, role, created_at 
      FROM users 
      WHERE username = '$usernameEsc' 
      LIMIT 1";
$res = mysqli_query($conn, $q);

if (!$res || mysqli_num_rows($res) === 0) {
    echo json_encode(["success" => false, "message" => "Username/password salah"]);
    exit;
}

$user = mysqli_fetch_assoc($res);

if (!password_verify($password, $user['password'])) {
    echo json_encode(["success" => false, "message" => "Username/password salah"]);
    exit;
}

// SIMPAN SESSION
$_SESSION['user'] = [
    "id" => (int)$user["id"],
    "username" => $user["username"],
    "role" => $user["role"]
];

unset($user["password"]);

echo json_encode([
    "success" => true,
    "message" => "Login berhasil",
    "data" => [
        "user" => $_SESSION['user']
    ]
]);
