-- MySQL dump 10.13  Distrib 8.0.45, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: jugueteria_azul
-- ------------------------------------------------------
-- Server version	8.0.45

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `historial_acciones`
--

DROP TABLE IF EXISTS `historial_acciones`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `historial_acciones` (
  `id` int NOT NULL AUTO_INCREMENT,
  `id_usuario` int NOT NULL,
  `tipo_accion` enum('venta','venta_cancelada','producto_crear','producto_editar','producto_eliminar','usuario_crear','usuario_editar','usuario_resetear_password','categoria_crear','categoria_editar','categoria_eliminar','login') COLLATE utf8mb4_unicode_ci NOT NULL,
  `descripcion` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `direccion_ip` varchar(45) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `navegador` varchar(500) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `fecha_creacion` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_id_usuario` (`id_usuario`),
  KEY `idx_tipo_accion` (`tipo_accion`),
  KEY `idx_fecha_creacion` (`fecha_creacion`),
  CONSTRAINT `historial_acciones_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `historial_acciones`
--

LOCK TABLES `historial_acciones` WRITE;
/*!40000 ALTER TABLE `historial_acciones` DISABLE KEYS */;
INSERT INTO `historial_acciones` VALUES (1,3,'login','Admin Jefe inició sesión','::1','PostmanRuntime/7.51.1','2026-02-17 17:26:12'),(2,3,'login','Admin Jefe inició sesión','::1','PostmanRuntime/7.51.1','2026-02-17 19:08:04'),(3,3,'login','Admin Jefe inició sesión','::1','PostmanRuntime/7.51.1','2026-02-17 22:19:11'),(4,3,'usuario_crear','Creó el usuario Juan López (juan_lópezEJA)','::1','PostmanRuntime/7.51.1','2026-02-17 22:22:53'),(5,3,'categoria_crear','Creó la categoría \"Muñecas\" ?','::1','PostmanRuntime/7.51.1','2026-02-18 00:09:02'),(6,3,'categoria_crear','Creó la categoría \"Vehículos\" ?','::1','PostmanRuntime/7.51.1','2026-02-18 00:15:58'),(7,3,'categoria_crear','Creó la categoría \"Deportes\" ⚽','::1','PostmanRuntime/7.51.1','2026-02-18 00:18:02'),(8,3,'categoria_crear','Creó la categoría \"Educativos\" ?','::1','PostmanRuntime/7.51.1','2026-02-18 00:19:06'),(9,3,'categoria_crear','Creó la categoría \"Peluches\" ?','::1','PostmanRuntime/7.51.1','2026-02-18 00:22:04'),(10,3,'login','Admin Jefe inició sesión','::1','PostmanRuntime/7.51.1','2026-02-18 00:25:13'),(11,3,'login','Admin Jefe inició sesión','::1','PostmanRuntime/7.51.1','2026-02-18 02:02:14'),(12,3,'producto_crear','Creó el producto \"Barbie Fashionista\" (J0001)','::1','PostmanRuntime/7.51.1','2026-02-18 02:12:56'),(13,3,'producto_crear','Creó el producto \"Hot Wheels Pack 5\" (J0002)','::1','PostmanRuntime/7.51.1','2026-02-18 02:14:03'),(14,3,'producto_crear','Creó el producto \"Balón de Fútbol Nike\" (J0003)','::1','PostmanRuntime/7.51.1','2026-02-18 02:14:14'),(15,3,'producto_crear','Creó el producto \"Rompecabezas 1000 Piezas\" (J0004)','::1','PostmanRuntime/7.51.1','2026-02-18 02:14:25'),(16,3,'producto_crear','Creó el producto \"Oso de Peluche Grande\" (J0005)','::1','PostmanRuntime/7.51.1','2026-02-18 02:14:55'),(17,3,'venta','Realizó una venta de 2 productos por $910.00 (efectivo)','::1','PostmanRuntime/7.51.1','2026-02-18 02:25:43'),(18,3,'venta_cancelada','Canceló la venta #1. Motivo: Cliente devolvió productos','::1','PostmanRuntime/7.51.1','2026-02-18 02:28:08'),(19,3,'venta','Realizó una venta de 1 producto por $450.00 (transferencia)','::1','PostmanRuntime/7.51.1','2026-02-18 02:32:24'),(20,3,'login','Admin Jefe inició sesión','::1','PostmanRuntime/7.51.1','2026-02-18 14:47:34');
/*!40000 ALTER TABLE `historial_acciones` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-02-18 10:09:58
