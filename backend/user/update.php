<?php
include "../config/header.php";
include "../config/db.php";
include "../config/auth.php";
require_admin();

$id       = (int)($_POST['id'] ?? 0);
$username = isset($_POST['username']) ? trim($_POST['username']) : null;
$password = $_POST['password'] ?? null;
$role     = $_POST['role'] ?? null;

$allowedRoles = ["admin","staff","user"];

if ($id <= 0) {
    echo json_encode(["success" => false, "message" => "ID wajib diisi"]);
    exit;
}

// cek user ada
$cekUser = mysqli_query($conn, "SELECT id FROM users WHERE id = $id LIMIT 1");
if (!$cekUser || mysqli_num_rows($cekUser) === 0) {
    echo json_encode(["success" => false, "message" => "User tidak ditemukan"]);
    exit;
}

$set = [];

// username update
if ($username !== null && $username !== "") {
    $usernameEsc = mysqli_real_escape_string($conn, $username);

    // cek unik (kecuali id ini)
    $cek = mysqli_query($conn, "SELECT id FROM users WHERE username = '$usernameEsc' AND id <> $id LIMIT 1");
    if ($cek && mysqli_num_rows($cek) > 0) {
        echo json_encode(["success" => false, "message" => "Username sudah dipakai"]);
        exit;
    }

    $set[] = "username = '$usernameEsc'";
}

// password update (kalau diisi)
if (is_string($password) && $password !== "") {
    $hash = password_hash($password, PASSWORD_BCRYPT);
    $hashEsc = mysqli_real_escape_string($conn, $hash);
    $set[] = "password = '$hashEsc'";
}

// role update
if ($role !== null) {
    if (!in_array($role, $allowedRoles, true)) {
        echo json_encode(["success" => false, "message" => "Role tidak valid"]);
        exit;
    }
    $roleEsc = mysqli_real_escape_string($conn, $role);
    $set[] = "role = '$roleEsc'";
}

if (count($set) === 0) {
    echo json_encode(["success" => false, "message" => "Tidak ada data untuk diupdate"]);
    exit;
}

$query = "UPDATE users SET " . implode(", ", $set) . " WHERE id = $id";

if (mysqli_query($conn, $query)) {
    echo json_encode(["success" => true, "message" => "User berhasil diupdate"]);
} else {
    echo json_encode(["success" => false, "message" => "Gagal update user"]);
}
?>
