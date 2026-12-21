<?php
session_start();
require __DIR__ . '/DbConn.php';
$user = $_SESSION["user"];


$name   = $user["Name"];
?>

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="trainer-home.css">
    <title>Trainer Home</title>
</head>
<body>
    <div>
        <div class="menubar">
            <label id="logo">Fit<label id="logo2">Connect</label></label>
            <label id="roletext"><a href="Trainer-info.php">Trainer</a></label>
            <div id="options">
                <a href="trainer-home.html" id="o1" class="active">Home</a>
                <a href="trainer-Job.html" id="o2">Gym Jobs</a>
                <a href="T-Gymmers.html" id="o3">Gymmers</a>
                <a href="Trainer-Notification.html" id="o4">Notifications</a>
                <a href="trainer-home.html" id="o5">Messages</a>
                <a href="Trainer-Schedule.html" id="o6">Schedule</a>
                <a href="login.html" id="o7">Sign out</a>
            </div>
        </div>

        <div id="lblbox">
             <label id="lblHome">Sup <?= $name ?>!</label>
            <label id="lblcom">See what your gym community is up to.</label>
        </div>

        <div id="mypost">
            <input type="text" id="inp1" placeholder="Share a tip with your gymmers">
            <button type="button" id="btnPost">Post</button>
        </div>

        <div id="postbottom">
            <label for="postImage" id="btnPhoto">+ Add photo</label>
            <input type="file" id="postImage" accept="image/*">
            <span id="fileName"></span>
        </div>

        <div id="feed">

            

        </div>
    </div>
    
    <script src="trainer-home.js"></script>
</body>
</html>