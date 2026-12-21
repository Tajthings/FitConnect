<?php
session_start();
require __DIR__ . '/DbConn.php';

$tid = $_SESSION["user"]["ID"];   

$stmt = $conn->prepare("SELECT ID, Name, Age, Height, Phone, image FROM users
                        WHERE ID IN (SELECT Gymmer FROM Connections WHERE Trainer = ?)");
$stmt->bind_param("i", $tid);
$stmt->execute();
$result = $stmt->get_result();

$gymmers = [];
while ($row = $result->fetch_assoc()) {
    $gymmers[] = $row;
}

echo json_encode($gymmers);

?>