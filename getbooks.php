<?php

header("Content-Type: application/json");

include "dbconnect.php";

$sql = "SELECT * FROM books";

$result = $conn->query($sql);

$books = [];

if ($result) {
    while ($row = $result->fetch_assoc()) {
        $books[] = $row;
    }
}

echo json_encode($books);

$conn->close();

?>