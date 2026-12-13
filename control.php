<?php

require_once "conexion.php";

$accion = $_REQUEST["a"] ?? "";

// ---------------- GUARDAR PUNTAJE ----------------

if ($accion === "guardar") {
    if (!isset($_POST["nombre"]) || !isset($_POST["puntaje"])) {
        http_response_code(400);
        echo "Datos invalidos";
        exit;
    }

    $nombre = mb_substr(trim($_POST["nombre"]), 0, 80);
    $puntaje = intval($_POST["puntaje"]);
    $movimientos = isset($_POST["movimientos"]) ? max(0, intval($_POST["movimientos"])) : 0;

    if ($nombre === "") {
        http_response_code(400);
        echo "Nombre vacio";
        exit;
    }

    if (!isset($mysqli) || $mysqli->connect_errno) {
        http_response_code(500);
        echo "Error de conexion a la base de datos";
        exit;
    }

    $stmt = $mysqli->prepare(
        "INSERT INTO puntajes (nombre, puntaje, movimientos) VALUES (?, ?, ?)"
    );

    if (!$stmt) {
        http_response_code(500);
        echo "Error al preparar consulta: " . $mysqli->error;
        exit;
    }

    $stmt->bind_param("sii", $nombre, $puntaje, $movimientos);

    if ($stmt->execute()) {
        echo "OK";
    } else {
        http_response_code(500);
        echo "Error al guardar: " . $stmt->error;
    }

    $stmt->close();
    exit;
}

// ---------------- CONSULTAR RANKING ----------------

if ($accion === "ranking") {
    header("Content-Type: application/json; charset=utf-8");

    if (!isset($mysqli) || $mysqli->connect_errno) {
        http_response_code(500);
        echo json_encode([]);
        exit;
    }

    $res = $mysqli->query(
        "SELECT nombre, puntaje, movimientos FROM puntajes ORDER BY puntaje DESC LIMIT 10"
    );

    if (!$res) {
        http_response_code(500);
        echo json_encode([]);
        exit;
    }

    $datos = [];

    while ($row = $res->fetch_assoc()) {
        $row["nombre"] = (string) $row["nombre"];
        $row["puntaje"] = (int) $row["puntaje"];
        $row["movimientos"] = (int) $row["movimientos"];
        $datos[] = $row;
    }

    $res->free();
    echo json_encode($datos, JSON_UNESCAPED_UNICODE);
    exit;
}

http_response_code(400);
echo "Accion invalida";