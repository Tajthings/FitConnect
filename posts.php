<?php
require __DIR__ . '/DbConn.php';


if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $userName = $_POST["username"];
    $userRole = $_POST["usertype"];
    $postText = $conn->real_escape_string($_POST["usertext"]);
    $image = $_FILES["postimage"];
    $imageName = $image["name"];

    $folder = "uploads/";

    $newImageName = uniqid() . "_" . $imageName;

    $imagePath = $folder . $newImageName;


    move_uploaded_file($image["tmp_name"], $imagePath);

$sql = "INSERT INTO posts (UserName, UserRole, PostText, PostImage)
        VALUES ('$userName', '$userRole', '$postText', '$imagePath')";

$conn->query($sql);
} 
else{
        $sql = "SELECT * FROM posts ORDER BY Id DESC";   
        $result = $conn->query($sql);

        $dbposts = [];

        while ($row = $result->fetch_assoc()) {
                
               $dbposts[] = $row;
        }

       echo json_encode($dbposts);
}
?>
