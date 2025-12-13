<?php
header('Content-Type: application/json; charset=utf-8');

echo json_encode([
    "project" => "Dapur Sahda - Cake Shop API",
    "author"  => "UAS Kelompok 1",
    "status"  => "API is running",
    "auth" => [
        "type" => "PHP Session (cookie-based)",
        "notes" => [
            "Login akan membuat session dan mengirim cookie PHPSESSID.",
            "Untuk akses via browser frontend, wajib pakai credentials (fetch: credentials:'include', axios: withCredentials:true).",
            "Endpoint CART & ORDER wajib login.",
            "Endpoint USER & CAKE admin only."
        ]
    ],
    "endpoints" => [
        "ADMIN ONLY HAVE ACCESS" => [
            "CAKE ENDPOINTS" => [
                "POST   /cake/create.php",
                "POST   /cake/update.php",
                "POST   /cake/delete.php",
                "GET    /cake/download.php?file=nama_file.jpg"
            ],
            "USER ENDPOINTS" => [
                "GET    /user/read.php",
                "POST   /user/create.php",
                "POST   /user/update.php",
                "POST   /user/delete.php"
            ],
            "ORDER ENDPOINTS (ADMIN)" => [
                "GET    /order/history_all.php"
            ]
        ],

        "PUBLIC (NO LOGIN REQUIRED)" => [
            "AUTH ENDPOINTS" => [
                "POST   /auth/register.php",
                "POST   /auth/login.php"
            ],
            "CAKE ENDPOINTS" => [
                "GET    /cake/read.php",
                "GET    /cake/read_one.php?cake_id=1"
            ]
        ],

        "LOGIN REQUIRED (USER/ADMIN)" => [
            "AUTH SESSION" => [
                "POST   /auth/logout.php",
                "GET    /auth/me.php"
            ],
            "CART ENDPOINTS" => [
                "GET    /cart/read.php",
                "POST   /cart/add.php",
                "POST   /cart/update.php",
                "POST   /cart/delete.php",
                "POST   /cart/clear.php"
            ],
            "ORDER ENDPOINTS (USER)" => [
                "POST   /order/checkout.php",
                "GET    /order/history.php",
                "GET    /order/detail.php?order_id=1"
            ]
        ]
    ],
    "example_requests" => [
        "login" => [
            "method" => "POST",
            "path" => "/auth/login.php",
            "body" => ["username" => "admin", "password" => "123456"]
        ],
        "add_to_cart" => [
            "method" => "POST",
            "path" => "/cart/add.php",
            "body" => ["cake_id" => 1, "quantity" => 2]
        ],
        "checkout" => [
            "method" => "POST",
            "path" => "/order/checkout.php",
            "body" => new stdClass()
        ]
    ]
], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
