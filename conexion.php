<?php

$host = "127.0.0.1";
$user = "root";
$pass = "";
$db = "juegop5js";

$esRanking = (($_REQUEST["a"] ?? "") === "ranking");

$mysqli = @new mysqli($host, $user, $pass, $db);

if ($mysqli->connect_errno) {
    http_response_code(500);
    if ($esRanking) {
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode([]);
    } else {
        echo "Error de conexion: " . $mysqli->connect_error;
    }
    exit;
}

if (!$mysqli->set_charset("utf8mb4")) {
    http_response_code(500);
    if ($esRanking) {
        header("Content-Type: application/json; charset=utf-8");
        echo json_encode([]);
    } else {
        echo "Error al configurar charset";
    }
    exit;
}