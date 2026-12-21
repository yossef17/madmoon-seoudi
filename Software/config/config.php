<?php

$host = 'localhost';
$user = 'root';
$pass = '';
$db = 'madmoon_db';

$conn = mysqli_connect($host, $user, $pass, $db);

if (!$conn) {
    die('Database connection failed: ' . mysqli_connect_error());
}
