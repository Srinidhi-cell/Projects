<?php

header("Content-Type: application/json");

include "dbconnect.php";

$email = $_POST["email"] ?? "";
$password = $_POST["password"] ?? "";

if (empty($email) || empty($password)) {

    echo json_encode([
        "success" => false,
        "message" => "Please enter email and password."
    ]);

    exit;
}

$sql = "SELECT * FROM customers WHERE email = ?";

$stmt = $conn->prepare($sql);

$stmt->bind_param("s", $email);

$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows === 0) {

    echo json_encode([
        "success" => false,
        "message" => "Invalid email or password."
    ]);

    exit;
}

$user = $result->fetch_assoc();

if (password_verify($password, $user["password"])) {

    echo json_encode([
        "success" => true,
        "message" => "Login successful.",
        "name" => $user["name"],
        "email" => $user["email"]
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Invalid email or password."
    ]);
}

$stmt->close();
$conn->close();

?>