
<?php

require_once __DIR__ . '/../config/config.php';

if (isset($_POST['product_name']) && isset($_POST['product_price'])){
	// global $conn;
	$product_id =time();
	$product_name = $_POST['product_name'];
	$product_price = $_POST['product_price'];

	$query = "INSERT INTO product(id, name, price) VALUES ('$product_id','$product_name', '$product_price')";
	$result = $conn->query($query);
	

	if ($result){
		echo "Success";
	}
}else{
	?>
	<!DOCTYPE html>

<html>

	<head>
		<title>Admin Panal</title>
	</head>
	<body>

	<form action="" method="POST">
		<input type="text" name="product_name" placeholder="name of product here">
		<input type="text" name="product_price" placeholder="price of product here">
		<input type="submit" value="Insert">
	</form>


	</body>
</html>
<?php
}
?>