<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";
require_admin();

$username = trim($_POST['username'] ?? "");
$password = $_POST['password'] ?? "";
$role     = $_POST['role'] ?? "user";

$allowedRoles = ["admin","user"];

if ($username === "" || $password === "") {
    echo json_encode(["success" => false, "message" => "Username dan password wajib diisi"]);
    exit;
}

if (!in_array($role, $allowedRoles, true)) {
    echo json_encode(["success" => false, "message" => "Role tidak valid"]);
    exit;
}

$usernameEsc = mysqli_real_escape_string($conn, $username);

// cek username unik
$cek = mysqli_query($conn, "SELECT id FROM users WHERE username = '$usernameEsc' LIMIT 1");
if ($cek && mysqli_num_rows($cek) > 0) {
    echo json_encode(["success" => false, "message" => "Username sudah dipakai"]);
    exit;
}

$hash = password_hash($password, PASSWORD_BCRYPT);
$hashEsc = mysqli_real_escape_string($conn, $hash);
$roleEsc = mysqli_real_escape_string($conn, $role);

$query = "INSERT INTO users (username, password, role) VALUES ('$usernameEsc', '$hashEsc', '$roleEsc')";

if (mysqli_query($conn, $query)) {
    echo json_encode([
        "success" => true,
        "message" => "User berhasil dibuat",
        "data" => [
            "id" => mysqli_insert_id($conn),
            "username" => $username,
            "role" => $role
        ]
    ]);
} else {
    echo json_encode(["success" => false, "message" => "Gagal membuat user"]);
}
?>
