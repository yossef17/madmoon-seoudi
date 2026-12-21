<?php

require_once __DIR__ . '/config/config.php';
require_once __DIR__ . '/src/functions.php';

if(isset($_GET['product'])){

    $product = $_GET['product'];

    if ($product == "all"){

        $result = get_detelis_all_products();
        while($row = $result->fetch_assoc()){

		    echo $row['name'];
		    echo " ";
		    echo $row['price'];
		    echo "--------------";

		}

    }else{

        if(is_exit_product($product)){

            $result = get_detelis_product($product);
            $row = $result->fetch_assoc();

            echo $row['name'];
            echo " "; 
            echo $row['price'];
            echo "--------------";
        }
    }
}

if(isset($_GET['profile'])){
	$user_id = $_GET['profile'];
	$result = get_detelis_profile($user_id);
	$row = $result->fetch_assoc();
	echo $row['email'];
}

 
?>


