-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 16, 2026 at 03:57 PM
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
-- Database: `lanternlib`
--

-- --------------------------------------------------------

--
-- Table structure for table `books`
--

CREATE TABLE `books` (
  `id` int(11) NOT NULL,
  `title` varchar(150) NOT NULL,
  `author` varchar(100) NOT NULL,
  `genre` varchar(50) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `stock` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `books`
--

INSERT INTO `books` (`id`, `title`, `author`, `genre`, `price`, `stock`) VALUES
(1, 'The Family Upstairs', 'Lisa Jewell', 'Mystery', 399.00, 6),
(2, 'Murder on the Orient Express', 'Agatha Christie', 'Mystery', 450.00, 6),
(3, 'Harry Potter and the Philosopher\'s Stone', 'J.K. Rowling', 'Fantasy', 499.00, 8),
(4, 'Agniputra', 'Vadhan', 'Fantasy', 599.00, 7),
(5, 'King of Wrath', 'Ana Huang', 'Romance', 350.00, 5),
(6, 'A Brief History of Time', 'Stephen Hawking', 'Science', 550.00, 5),
(7, 'The Hobbit', 'J.R.R. Tolkien', 'Fantasy', 450.00, 9),
(8, 'The Midnight Rose', 'Lucinda Riley', 'Fiction', 299.00, 11),
(9, 'The Da Vinci Code', 'Dan Brown', 'Mystery', 425.00, 8),
(10, 'Mahabharat', 'Kisari Mohan Ganguli', 'History', 650.00, 4);

-- --------------------------------------------------------

--
-- Table structure for table `customers`
--

CREATE TABLE `customers` (
  `id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(10) NOT NULL,
  `password` varchar(255) NOT NULL,
  `pincode` varchar(6) NOT NULL,
  `dob` date NOT NULL,
  `city` varchar(50) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `customers`
--

INSERT INTO `customers` (`id`, `name`, `email`, `phone`, `password`, `pincode`, `dob`, `city`) VALUES
(1, 'Srinidhi', 'k@gmail.com', '9080706050', '$2y$10$.Joa3loaJIvit4bNXEx2vOcN3KzJzYTCjWbZXeN/L169G9DBu6oLi', '637001', '2008-12-11', 'Namakkal'),
(2, 'kriya', 'k@gmail.com', '9080706050', '$2y$10$gOF51rGfWlP/rhquSZ0DN.J3hKAzPnVRv8fjUc8/pZbWuqHWwQSpW', '637001', '2008-12-11', 'Namakkal'),
(6, 'Srinidhi', 'k@gmail.com', '9080706050', '$2y$10$JHed9BaHsoPp/exsxC2ZOuGSsU1fRQHHPYur0mdjHcEqLcGURAa6q', '637001', '2006-11-18', 'Namakkal'),
(7, 'Srinidhi', 'k@gmail.com', '9080706050', '$2y$10$YnvSS8KH.Iakg8dEvihrKOMbCa/0HIybvLwfV/6NErvA43CjSdqzy', '637001', '2006-11-18', 'Namakkal'),
(8, 'Srinidhi', 'k@gmail.com', '9080706050', '$2y$10$bv/LgfRCbwqe73AxVrf6QeSP4beQj7osil6Df1JuYpI4L7g.k/dba', '637001', '2026-09-30', 'Namakkal'),
(9, 'Ram', 'r@gmail.com', '9080706051', '$2y$10$ZK/gZpVqjOEunRgWMtbRz.3Uy3.NGgWk0XHXBpWsEmf2A6zWV/nxi', '637001', '2007-11-17', 'Madurai'),
(10, 'Srinidhi', 'k@gmail.com', '9080706050', '$2y$10$g.ugRshyR0JaC6sSAl8fAuxK1439U1oOkFCx0n6HW704RSYiyjUXC', '637001', '2006-11-18', 'Namakkal');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(11) NOT NULL,
  `invoice_number` varchar(20) NOT NULL,
  `customer_email` varchar(100) NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `discount` decimal(10,2) NOT NULL,
  `gst` decimal(10,2) NOT NULL,
  `shipping` decimal(10,2) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `order_date` date NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `invoice_number`, `customer_email`, `subtotal`, `discount`, `gst`, `shipping`, `total`, `order_date`) VALUES
(1, '968368', 'k@gmail.com', 900.00, 72.00, 149.04, 50.00, 1027.04, '2026-09-24'),
(2, '377317', 'k@gmail.com', 1197.00, 215.46, 176.68, 50.00, 1208.22, '2026-10-04'),
(3, '567180', 'k@gmail.com', 399.00, 31.92, 66.07, 50.00, 483.15, '2026-10-07'),
(4, '462003', 'k@gmail.com', 3246.00, 856.00, 430.20, 0.00, 2820.20, '2026-10-07');

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` int(11) NOT NULL,
  `order_id` int(11) NOT NULL,
  `book_title` varchar(150) NOT NULL,
  `quantity` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `item_total` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `book_title`, `quantity`, `price`, `item_total`) VALUES
(1, 2, 'The Family Upstairs', 1, 399.00, 399.00),
(2, 2, 'The Family Upstairs', 2, 399.00, 798.00),
(3, 3, 'The Family Upstairs', 1, 399.00, 399.00),
(4, 4, 'Murder on the Orient Express', 2, 450.00, 900.00),
(5, 4, 'Harry Potter and the Philosopher\'s Stone', 4, 499.00, 1996.00),
(6, 4, 'King of Wrath', 1, 350.00, 350.00);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `books`
--
ALTER TABLE `books`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `customers`
--
ALTER TABLE `customers`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_id` (`order_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `books`
--
ALTER TABLE `books`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `customers`
--
ALTER TABLE `customers`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
