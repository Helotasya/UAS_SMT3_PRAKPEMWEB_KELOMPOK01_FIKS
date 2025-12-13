<?php
$host = "localhost";    // Selalu aman untuk semua OS
$user = "root";
$pass = "";             // Ganti jika MySQL memiliki password
$dbname = "db-uas-kel-1";
$port = 3306;           // Port default MySQL

$conn = mysqli_connect($host, $user, $pass, $dbname, $port);

if (!$conn) {
    die(json_encode([
        "success" => false,
        "error" => "Koneksi gagal: " . mysqli_connect_error()
    ]));
}
?>
