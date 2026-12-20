<?php
require __DIR__ . '/DbConn.php';
 $sql = "SELECT * FROM gyms ORDER BY Id DESC";   
 $result = $conn->query($sql);

 $dbgyms = [];

    while ($row = $result->fetch_assoc()) {
                
               $dbgyms[] = $row;
        }

       echo json_encode($dbgyms);

?>
