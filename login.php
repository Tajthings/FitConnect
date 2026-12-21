<?php
session_start();
require __DIR__ . '/DbConn.php';

$email = $_POST["email"];
$password = $_POST["pass"];

$sql = "SELECT * FROM users WHERE email='$email' AND password='$password'";
$result = $conn->query($sql);

if ($result->num_rows == 1) {
    $user = $result->fetch_assoc();
    $_SESSION["user"] = $user;
    echo json_encode($_SESSION["user"]);
}
else {
     echo json_encode(["Type" => "fail"]);
}
?>