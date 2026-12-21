<?php
session_start();
require __DIR__ . '/DbConn.php';

$tid = $_SESSION["user"]["ID"];   

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $memberid = $_POST["memberid"];
    $day      = $_POST["day"];
    $time     = $_POST["time"];
    $workout  = $_POST["workout"];

    
    $stmt = $conn->prepare("SELECT Name FROM users WHERE ID = ?");
    $stmt->bind_param("i", $memberid);
    $stmt->execute();
    $member = $stmt->get_result()->fetch_assoc();

    if (!$member) {
        echo "No user with this ID.";
        exit;
    }

    $membername = $member["Name"];

    $stmt = $conn->prepare("INSERT INTO Schedule (trainerid, memberid, membername, Day, SessionTime, Workout)
                            VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->bind_param("iissss", $tid, $memberid, $membername, $day, $time, $workout);
    $stmt->execute();

    echo "Session added!";
}
else {

    $stmt = $conn->prepare("SELECT * FROM Schedule WHERE trainerid = ? ORDER BY sid");
    $stmt->bind_param("i", $tid);
    $stmt->execute();
    $result = $stmt->get_result();

    $sessions = [];
    while ($row = $result->fetch_assoc()) {
        $sessions[] = $row;
    }

    echo json_encode($sessions);
}

?>