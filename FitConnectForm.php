<?php

require __DIR__ . '/DbConn.php';

$name = $_POST["name"];
$email = $_POST["email"];
$password = $_POST["pass"];
$phone = $_POST["phone"];
$age = $_POST["age"];
$height = $_POST["height"];
$address = $_POST["address"];
$type = $_POST["type"];
$gymName = $_POST["currentGym"];


$image = $_FILES["profileImage"];

$imageName = $image["name"];

$folder = "uploads/";

$newImageName = uniqid() . "_" . $imageName;

$imagePath = $folder . $newImageName;


move_uploaded_file($image["tmp_name"], $imagePath);



$sql = "INSERT INTO users
(name, email, password, phone, age, height, address, type, GymName, image)
VALUES
('$name', '$email', '$password', '$phone', '$age', '$height', '$address', '$type', '$gymName', '$imagePath')";

$conn->query($sql);

echo "Gymmer registered successfully!";

?>