-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 13-12-2026 a las 21:17:14
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `juegop5js`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `puntajes`
--

CREATE TABLE `puntajes` (
  `id` int(11) NOT NULL,
  `nombre` varchar(80) NOT NULL,
  `puntaje` int(11) NOT NULL DEFAULT 0,
  `movimientos` int(11) NOT NULL DEFAULT 0,
  `creado_en` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `puntajes`
--

INSERT INTO `puntajes` (`id`, `nombre`, `puntaje`, `movimientos`, `creado_en`) VALUES
(1, 'Prueba1', 123, 0, '2026-12-13 17:26:29'),
(2, 'pruebaDos', 23, 0, '2026-12-13 17:31:43'),
(3, 'GUARDARMovimient', 24, 0, '2026-12-13 18:16:13'),
(4, 'guardarmov2', 38, 55, '2026-12-13 18:25:10'),
(5, 'pruebamobile', 16, 46, '2026-12-13 19:01:26'),
(6, 'candepruebafinales', 24, 28, '2026-12-13 19:25:29'),
(7, 'pruebaanimaciontable', 34, 74, '2026-12-13 19:29:20'),
(8, 'pruebafinales2', 6, 28, '2026-12-13 19:31:44'),
(9, 'Pruebafinal', 18, 44, '2026-12-13 20:01:51'),
(10, 'DANIEL', 32, 34, '2026-12-13 20:03:01'),
(11, 'pruebas finales partemil', 11, 16, '2026-12-13 20:06:44'),
(12, 'PRUEBA GANO', 184, 55, '2026-12-13 20:08:37'),
(13, 'Juliana', 14, 19, '2026-12-13 20:13:45'),
(14, 'MELODY', 4, 8, '2026-12-13 20:16:34');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `puntajes`
--
ALTER TABLE `puntajes`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `puntajes`
--
ALTER TABLE `puntajes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=15;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
