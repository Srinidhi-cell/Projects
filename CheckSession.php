<?php

session_start();

header("Content-Type: application/json");
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");

if (isset($_SESSION["customerEmail"])) {

    echo json_encode([
        "loggedIn" => true,
        "email" => $_SESSION["customerEmail"],
        "name" => $_SESSION["customerName"]
    ]);

} else {

    echo json_encode(["loggedIn" => false]);
}

?>