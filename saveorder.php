<?php

session_start();

header("Content-Type: application/json");

include "dbconnect.php";

if (!isset($_SESSION["customerEmail"])) {
    echo json_encode([
        "success" => false,
        "message" => "You must be signed in to place an order."
    ]);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode([
        "success" => false,
        "message" => "Invalid request method."
    ]);
    exit;
}

$invoiceNumber = $_POST["invoiceNumber"] ?? "";
$customerEmail = $_SESSION["customerEmail"];   // always from the session
$subtotal = $_POST["subtotal"] ?? 0;
$discount = $_POST["discount"] ?? 0;
$gst = $_POST["gst"] ?? 0;
$shipping = $_POST["shipping"] ?? 0;
$total = $_POST["total"] ?? 0;

$items = json_decode($_POST["items"] ?? "[]", true);

$orderDate = date("Y-m-d");

if (empty($invoiceNumber)) {
    echo json_encode([
        "success" => false,
        "message" => "Invoice number is missing."
    ]);
    exit;
}

if (empty($items)) {
    echo json_encode([
        "success" => false,
        "message" => "Cart is empty."
    ]);
    exit;
}

$conn->begin_transaction();

try {

    // 1. Save order
    $sql = "INSERT INTO orders
            (invoice_number, customer_email, subtotal, discount, gst, shipping, total, order_date)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)";

    $stmt = $conn->prepare($sql);

    if (!$stmt) {
        throw new Exception("Order SQL prepare failed: " . $conn->error);
    }

    $stmt->bind_param(
        "ssddddds",
        $invoiceNumber,
        $customerEmail,
        $subtotal,
        $discount,
        $gst,
        $shipping,
        $total,
        $orderDate
    );

    if (!$stmt->execute()) {
        throw new Exception("Order insert failed: " . $stmt->error);
    }

    $orderId = $stmt->insert_id;
    $stmt->close();


    // 2. Prepare order item insert
    $itemStmt = $conn->prepare(
        "INSERT INTO order_items
         (order_id, book_title, quantity, price, item_total)
         VALUES (?, ?, ?, ?, ?)"
    );

    if (!$itemStmt) {
        throw new Exception("Item SQL prepare failed: " . $conn->error);
    }


    // 3. Prepare stock update
    $stockStmt = $conn->prepare(
        "UPDATE books
         SET stock = stock - ?
         WHERE id = ? AND stock >= ?"
    );

    if (!$stockStmt) {
        throw new Exception("Stock SQL prepare failed: " . $conn->error);
    }


    // 4. Save items + reduce stock
    foreach ($items as $item) {

        $bookId = (int)$item["book"]["id"];
        $bookTitle = $item["book"]["title"];
        $quantity = (int)$item["quantity"];
        $price = (float)$item["book"]["price"];
        $itemTotal = (float)$item["total"];

        $stockStmt->bind_param("iii", $quantity, $bookId, $quantity);

        if (!$stockStmt->execute()) {
            throw new Exception("Stock update failed: " . $stockStmt->error);
        }

        if ($stockStmt->affected_rows === 0) {
            throw new Exception("Not enough stock available for: " . $bookTitle);
        }

        $itemStmt->bind_param(
            "isidd",
            $orderId,
            $bookTitle,
            $quantity,
            $price,
            $itemTotal
        );

        if (!$itemStmt->execute()) {
            throw new Exception("Order item insert failed: " . $itemStmt->error);
        }
    }

    $stockStmt->close();
    $itemStmt->close();

    // 5. Commit
    $conn->commit();

    echo json_encode([
        "success" => true,
        "message" => "Order, items and stock updated successfully.",
        "orderId" => $orderId
    ]);

}
catch (Exception $e) {

    $conn->rollback();

    echo json_encode([
        "success" => false,
        "message" => $e->getMessage()
    ]);
}

$conn->close();

?>