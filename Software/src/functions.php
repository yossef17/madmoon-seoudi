<?php

require_once __DIR__ . '/../config/config.php';


function is_exit_product($product_name){

    global $conn;

    $product_name = mysqli_real_escape_string($conn, $product_name);

    $query = "SELECT name FROM product WHERE name = '$product_name'";

    $is_exit = $conn->query($query);

    if ($is_exit && $is_exit->num_rows > 0){
        return 1;
    }

    return 0;
}


function get_detelis_product($product_name){

    global $conn;

    $product_name = mysqli_real_escape_string($conn, $product_name);

    $query = "SELECT * FROM product WHERE name = '$product_name'";

    $detelis = $conn->query($query);

    return $detelis;
}


function get_detelis_all_products(){

    global $conn;

    $query = "SELECT * FROM product";

    $all_products = $conn->query($query);

    return $all_products;
}


function get_detelis_profile($user_id){

    global $conn;

    $user_id = mysqli_real_escape_string($conn, $user_id);

    $query = "SELECT email FROM users WHERE id = '$user_id'";

    $data = $conn->query($query);

    return $data;
}

?>