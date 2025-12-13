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

// cek username unik
$cek = mysqli_query($conn, "SELECT id FROM users WHERE username = '$usernameEsc' LIMIT 1");
if ($cek && mysqli_num_rows($cek) > 0) {
    echo json_encode(["success" => false, "message" => "Username sudah dipakai"]);
    exit;
}

$hash = password_hash($password, PASSWORD_BCRYPT);
$hashEsc = mysqli_real_escape_string($conn, $hash);

$query = "INSERT INTO users (username, password, role) VALUES ('$usernameEsc', '$hashEsc', 'user')";

if (mysqli_query($conn, $query)) {
    echo json_encode([
        "success" => true,
        "message" => "Register berhasil",
        "data" => [
            "id" => mysqli_insert_id($conn),
            "username" => $username,
            "role" => "user"
        ]
    ]);
} else {
    echo json_encode(["success" => false, "message" => "Register gagal"]);
}
?>
