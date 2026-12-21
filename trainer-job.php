<?php
session_start();
require __DIR__ . '/DbConn.php';

if ($_SERVER["REQUEST_METHOD"] === "POST") {

    $action = $_POST["action"];

    if ($action == "insert") {

        $mid   = $_POST["mid"];
        $uid   = $_SESSION["user"]["ID"];
        $uname = $_SESSION["user"]["Name"];

        $stmt = $conn->prepare("INSERT INTO TrainerRequests (mid, uname, uid) VALUES (?, ?, ?)");
        $stmt->bind_param("isi", $mid, $uname, $uid);
        $stmt->execute();

        echo "Application sent!";
    }
}
else {

    $result = $conn->query("SELECT * FROM Vacancies ORDER BY vid DESC");

    $dbjobs = [];
    while ($row = $result->fetch_assoc()) {
        $dbjobs[] = $row;
    }

    echo json_encode($dbjobs);
}

?>