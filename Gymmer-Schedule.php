<?php
session_start();
require __DIR__ . '/DbConn.php';

$uid = $_SESSION["user"]["ID"];  


$stmt = $conn->prepare("SELECT Day, SessionTime, Workout FROM Schedule
                        WHERE memberid = ? ORDER BY sid");
$stmt->bind_param("i", $uid);
$stmt->execute();
$result = $stmt->get_result();

$sessions = [];
while ($row = $result->fetch_assoc()) {
    $sessions[] = $row;
}


$trainer = null;

$stmt = $conn->prepare("SELECT trainerid FROM Schedule WHERE memberid = ? LIMIT 1");
$stmt->bind_param("i", $uid);
$stmt->execute();
$row = $stmt->get_result()->fetch_assoc();


if ($row) {
    $stmt = $conn->prepare("SELECT ID, Name FROM users WHERE ID = ?");
    $stmt->bind_param("i", $row["trainerid"]);
    $stmt->execute();
    $trainer = $stmt->get_result()->fetch_assoc();
}

echo json_encode(["sessions" => $sessions, "trainer" => $trainer]);

?>