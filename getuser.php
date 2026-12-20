<?php
session_start();

if (!isset($_SESSION["user"])) {
    echo json_encode(["error" => "not logged in"]);
    exit;
}

echo json_encode($_SESSION["user"]);
?>