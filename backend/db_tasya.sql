-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 12, 2025
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_tasya`
--

-- --------------------------------------------------------
-- Table structure for table `users`
-- --------------------------------------------------------

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `username` varchar(100) NOT NULL,
  `password` varchar(255) NOT NULL,
  `role` enum('admin','user') NOT NULL DEFAULT 'user',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- DUMMY USERS
-- password info:
-- admin  -> admin123
-- user1  -> user123
-- user2  -> user123

INSERT INTO `users` (`id`, `username`, `password`, `role`, `created_at`) VALUES
(1, 'admin', '$2y$10$1fYbUQxqgKp0s9h0F2nB4O5GmKJ8u8u3K0gO5p7mKcYpZ3q3zQ7iK', 'admin', '2025-12-12 11:27:55'),
(2, 'user1', '$2y$10$1fYbUQxqgKp0s9h0F2nB4O5GmKJ8u8u3K0gO5p7mKcYpZ3q3zQ7iK', 'user',  '2025-12-12 11:35:10'),
(3, 'user2', '$2y$10$1fYbUQxqgKp0s9h0F2nB4O5GmKJ8u8u3K0gO5p7mKcYpZ3q3zQ7iK', 'user',  '2025-12-12 11:40:22');

-- --------------------------------------------------------
-- Table structure for table `cakes`
-- --------------------------------------------------------

CREATE TABLE `cakes` (
  `id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `price` int(11) DEFAULT NULL,
  `image` varchar(255) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- DUMMY CAKES
INSERT INTO `cakes` (`id`, `name`, `price`, `image`, `created_at`) VALUES
(1, 'Kue Beras', 120000, 'kue_beras.jpg', '2025-12-10 06:46:42'),
(2, 'Brownies Coklat', 75000, 'brownies.jpg', '2025-12-10 07:10:00'),
(3, 'Cheesecake Original', 135000, 'cheesecake.jpg', '2025-12-10 08:20:00'),
(4, 'Red Velvet Slice', 45000, 'redvelvet.jpg', '2025-12-11 09:15:00'),
(5, 'Lapis Legit', 160000, 'lapis.jpg', '2025-12-12 06:31:19'),
(6, 'Tiramisu Cup', 38000, 'tiramisu.jpg', '2025-12-12 06:34:46');

-- --------------------------------------------------------
-- Table structure for table `cart_items`
-- --------------------------------------------------------

CREATE TABLE `cart_items` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `cake_id` int(11) NOT NULL,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- DUMMY CART ITEMS (user1 & user2)
INSERT INTO `cart_items` (`id`, `user_id`, `cake_id`, `quantity`, `created_at`) VALUES
(1, 2, 2, 2, '2025-12-12 12:10:00'),
(2, 2, 4, 1, '2025-12-12 12:12:00'),
(3, 3, 1, 1, '2025-12-12 12:20:00');

-- --------------------------------------------------------
-- Table structure for table `orders`
-- --------------------------------------------------------

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `total_price` int(11) NOT NULL DEFAULT 0,
  `status` enum('pending','paid','cancelled') NOT NULL DEFAULT 'pending',
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- DUMMY ORDERS
INSERT INTO `orders` (`id`, `user_id`, `total_price`, `status`, `created_at`) VALUES
(1, 2, 195000, 'paid',    '2025-12-12 12:30:00'),
(2, 3, 158000, 'pending', '2025-12-12 12:40:00');

-- --------------------------------------------------------
-- Table structure for table `order_items`
-- --------------------------------------------------------

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `cake_id` int(11) NOT NULL,
  `price` int(11) NOT NULL DEFAULT 0,
  `quantity` int(11) NOT NULL DEFAULT 1,
  `subtotal` int(11) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- DUMMY ORDER ITEMS
-- order 1 (user1): brownies x2 (150k) + red velvet x1 (45k) = 195k
INSERT INTO `order_items` (`id`, `order_id`, `cake_id`, `price`, `quantity`, `subtotal`, `created_at`) VALUES
(1, 1, 2, 75000, 2, 150000, '2025-12-12 12:30:00'),
(2, 1, 4, 45000, 1, 45000,  '2025-12-12 12:30:00'),
-- order 2 (user2): kue beras x1 (120k) + tiramisu x1 (38k) = 158k
(3, 2, 1, 120000, 1, 120000, '2025-12-12 12:40:00'),
(4, 2, 6, 38000,  1, 38000,  '2025-12-12 12:40:00');

-- --------------------------------------------------------
-- Indexes
-- --------------------------------------------------------

ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `username` (`username`);

ALTER TABLE `cakes`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `cart_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_cart_user` (`user_id`),
  ADD KEY `fk_cart_cake` (`cake_id`);

ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_orders_user` (`user_id`);

ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `fk_orderitems_order` (`order_id`),
  ADD KEY `fk_orderitems_cake` (`cake_id`);

-- --------------------------------------------------------
-- AUTO_INCREMENT
-- --------------------------------------------------------

ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

ALTER TABLE `cakes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

ALTER TABLE `cart_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

-- --------------------------------------------------------
-- Constraints (Foreign Keys)
-- --------------------------------------------------------

ALTER TABLE `cart_items`
  ADD CONSTRAINT `fk_cart_user`
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_cart_cake`
    FOREIGN KEY (`cake_id`) REFERENCES `cakes` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `orders`
  ADD CONSTRAINT `fk_orders_user`
    FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `order_items`
  ADD CONSTRAINT `fk_orderitems_order`
    FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_orderitems_cake`
    FOREIGN KEY (`cake_id`) REFERENCES `cakes` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
