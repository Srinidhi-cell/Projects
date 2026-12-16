<?php

header("Content-Type: application/json");

include "dbconnect.php";

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    echo json_encode([
        "success" => false,
        "message" => "Invalid request."
    ]);
    exit;
}


$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$phone = trim($_POST["phone"] ?? "");
$password = $_POST["password"] ?? "";
$pincode = trim($_POST["pincode"] ?? "");
$dob = $_POST["dob"] ?? "";
$city = trim($_POST["city"] ?? "");


/* Server-side validation */

if (
    empty($name) ||
    empty($email) ||
    empty($phone) ||
    empty($password) ||
    empty($pincode) ||
    empty($dob) ||
    empty($city)
) {

    echo json_encode([
        "success" => false,
        "message" => "All fields are required."
    ]);

    exit;
}


if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {

    echo json_encode([
        "success" => false,
        "message" => "Invalid email address."
    ]);

    exit;
}


if (!preg_match("/^[0-9]{10}$/", $phone)) {

    echo json_encode([
        "success" => false,
        "message" => "Phone number must contain 10 digits."
    ]);

    exit;
}


if (!preg_match("/^[0-9]{6}$/", $pincode)) {

    echo json_encode([
        "success" => false,
        "message" => "PIN code must contain 6 digits."
    ]);

    exit;
}


/* Hash password before storing */

$hashedPassword = password_hash($password, PASSWORD_DEFAULT);


/* Prepared statement */

$sql = "INSERT INTO customers
        (name, email, phone, password, pincode, dob, city)
        VALUES (?, ?, ?, ?, ?, ?, ?)";

$stmt = $conn->prepare($sql);

$stmt->bind_param(
    "sssssss",
    $name,
    $email,
    $phone,
    $hashedPassword,
    $pincode,
    $dob,
    $city
);


if ($stmt->execute()) {

    echo json_encode([
        "success" => true,
        "message" => "Registration successful! Your details have been saved."
    ]);

} else {

    echo json_encode([
        "success" => false,
        "message" => "Registration failed."
    ]);
}


$stmt->close();
$conn->close();

?>