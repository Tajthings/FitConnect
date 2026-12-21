<?php
session_start();

if (!isset($_SESSION["user"])) {
    header("Location: login.html");
    exit;
}

$user = $_SESSION["user"];

$name    = $user["Name"];
$userId  = $user["ID"];
$email   = $user["Email"];
$phone   = $user["Phone"];
$age     = $user["Age"];
$height  = $user["Height"];
$gym     = $user["GymName"];
$joined  = $user["Date"];
$type    = $user["Type"];
$image   = $user["image"];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="Trainer-info.css">
    <title>Trainer My Info</title>
</head>
<body>
    <div>

        <div class="menubar">
            <label id="logo">Fit<label id="logo2">Connect</label></label>
            <label id="roletext">TRAINER</label>
            <div id="options">
                <a href="trainer-home.html" id="o1">Home</a>
                <a href="trainer-Job.html" id="o2">Gym Jobs</a>
                <a href="T-Gymmers.html" id="o3">Gymmers</a>
                <a href="Trainer-Notification.html" id="o4">Notifications</a>
                <a href="#" id="o5">Messages</a>
                <a href="Trainer-Schedule.html" id="o6">Schedule</a>
                <a href="logout.php" id="o8">Sign out</a>
            </div>
        </div>

        <div id="allinfo">

            <div id="profile">
                <img id="profilephoto" src="<?= $image ?>" alt="<?= $name ?>">
                <label id="profilename"><?= $name ?></label>
                <label id="profiletype"><?= $type ?></label>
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
                        <span class="infolabel">Date joined</span>
                        <span class="infovalue"><?= $joined ?></span>
                    </div>
                </div>

                <a href="Trainer-Update.html" id="btnUpdate">Update info</a>

            </div>
        </div>

    </div>
</body>
</html>