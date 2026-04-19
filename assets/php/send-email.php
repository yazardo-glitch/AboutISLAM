<?php
//get data from form  
if(isset($_POST['submit'])){
    $name = $_POST['name'];
    $email= $_POST['email'];
    $message= $_POST['message'];


    $to = "support@aboutislam.it";
    $subject = "You have received a new message from: ";
    $txt ="Name = ". $name . "\r\n  Email = " . $email . "\r\n Message =" . $message;

    $headers = "From: " .$email;

    if($email!=NULL){
        mail($to,$subject,$txt,$headers);
    }

    // redirect
    header("Location:./thankyou.html");
}

?>