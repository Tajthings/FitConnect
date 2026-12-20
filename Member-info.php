<?php
session_start();

if (!isset($_SESSION["user"])) {
    header("Location: login.html");
    exit;
}

require __DIR__ . '/DbConn.php';

$user = $_SESSION["user"];

$name   = $user["Name"];
$userId = $user["ID"];
$email  = $user["Email"];
$phone  = $user["Phone"];
$age    = $user["Age"];
$height = $user["Height"];
$gym    = $user["GymName"];
$gymId  = $user["gymid"];
$joined = $user["Date"];
$image  = $user["image"];


$fee = "-";

if ($gymId != 0) {
    $stmt = $conn->prepare("SELECT fee FROM Gyms WHERE id = ?");
    $stmt->bind_param("i", $gymId);
    $stmt->execute();
    $row = $stmt->get_result()->fetch_assoc();

    if ($row && $row["fee"] !== null) {
        $fee = $row["fee"];
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="Member-info.css">
    <title>My Info</title>
</head>
<body>
    <div>

        <div class="menubar">
            <label id="logo">Fit<label id="logo2">Connect</label></label>
            <div id="options">
                <a href="home.php" id="o1">Home</a>
                <a href="find-gym.html" id="o2">Find Gyms</a>
                <a href="Gymmer-Notification.html" id="o3">Notifications</a>
                <a href="Member-info.php" id="o4" class="active">My Info</a>
                <a href="Gymmer-schedule.html" id="o5">Schedule</a>
                <a href="Member-info.php" id="o6">Messages</a>
                <a href="login.html" id="o7">Sign out</a>
            </div>
        </div>

        <div id="allinfo">

            <div id="profile">
                <img id="profilephoto" src="<?= $image ?>" alt="<?= $name ?>">
                <label id="profilename"><?= $name ?></label>
                <label id="profiletype">Gymmer</label>
            </div>

            <div id="infowrap">

                <span class="sectiontitle">ACCOUNT</span>
                <div class="infogrid">
                    <div class="infobox">
                        <span class="infolabel">Name</span>
                        <span class="infovalue"><?= $name ?></span>
                    </div>
                    <div class="infobox">
                        <span class="infolabel">User ID</span>
                        <span class="infovalue"><?= $userId ?></span>
                    </div>
                    <div class="infobox">
                        <span class="infolabel">Email</span>
                        <span class="infovalue"><?= $email ?></span>
                    </div>
                    <div class="infobox">
                        <span class="infolabel">Phone</span>
                        <span class="infovalue"><?= $phone ?></span>
                    </div>
                </div>

                <span class="sectiontitle">PERSONAL</span>
                <div class="infogrid">
                    <div class="infobox">
                        <span class="infolabel">Age</span>
                        <span class="infovalue"><?= $age ?></span>
                    </div>
                    <div class="infobox">
                        <span class="infolabel">Height</span>
                        <span class="infovalue"><?= $height ?></span>
                    </div>
                </div>

                <span class="sectiontitle">GYM</span>
                <div class="infogrid">
                    <div class="infobox">
                        <span class="infolabel">Current gym</span>
                        <span class="infovalue"><?= $gym ?></span>
                    </div>
                    <div class="infobox">
                        <span class="infolabel">Gym ID</span>
                        <span class="infovalue"><?= $gymId ?></span>
                    </div>
                    <div class="infobox wide">
                        <span class="infolabel">Date joined</span>
                        <span class="infovalue"><?= $joined ?></span>
                    </div>
                </div>

                <span class="sectiontitle">PAYMENT</span>
                <div class="infogrid">
                    <div class="infobox">
                        <span class="infolabel">Gym fee</span>
                        <span class="infovalue"><?= $fee ?></span>
                    </div>
                </div>

                <div id="updatewrap">
                    <button type="button" id="btnUpdate" onclick="location.href='Gymmer-Update.html'">Update info</button>
                </div>

            </div>
        </div>

    </div>
</body>
</html>