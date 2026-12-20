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
    <link rel="stylesheet" href="home.css">
    <title>Home</title>
</head>
<body>
    <div>
        <div class="menubar">
            <label id="logo">Fit<label id="logo2">Connect</label></label>
            <div id="options">
                <a href="home.php" id="o1" class="active">Home</a>
                <a href="find-gym.html" id="o2">Find Gyms</a>
                <a href="Gymmer-Notification.html" id="o3">Notifications</a>
                <a href="Member-info.php" id="o7">My Info</a>
                <a href="Gymmer-schedule.html" id="o4">Schedule</a>
                <a href="home.html" id="o5">Messages</a>
                <a href="login.html" id="o6">Sign out</a>
            </div>
        </div>

        <div id="lblbox">
            <label id="lblHome">Sup <?= $name ?>!</label>
            <label id="lblcom">See what your gym community is up to.</label>
        </div>

        <div id="mypost">
                 <div id="posttop">
        <input type="text" id="inp1" placeholder="Share something with your gym">
        <button type="button" id="btnPost">Post</button>
    </div>

    <div id="postbottom">
        <label for="postImage" id="btnPhoto">+ Add photo</label>
        <input type="file" id="postImage" accept="image/*">
        <span id="fileName"></span>
    </div>
        </div>
          
    </div>

        <div id="feed">

            
            

        </div>
    </div>
    
    <script src="home.js"></script>
</body>
</html>