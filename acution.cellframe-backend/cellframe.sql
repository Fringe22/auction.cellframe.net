/*
 Navicat Premium Data Transfer

 Source Server         : localhost_3306
 Source Server Type    : MySQL
 Source Server Version : 100413
 Source Host           : localhost:3306
 Source Schema         : cellframe

 Target Server Type    : MySQL
 Target Server Version : 100413
 File Encoding         : 65001

 Date: 06/01/2022 23:01:12
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for auction
-- ----------------------------
DROP TABLE IF EXISTS `auction`;
CREATE TABLE `auction`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `maxRange` int(11) NULL DEFAULT NULL,
  `minScore` int(11) NULL DEFAULT NULL,
  `activeState` int(11) NULL DEFAULT NULL,
  `auctionState` tinyint(1) NULL DEFAULT NULL,
  `created_at` timestamp(0) NOT NULL DEFAULT current_timestamp(0),
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = MyISAM AUTO_INCREMENT = 2 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Fixed;

-- ----------------------------
-- Records of auction
-- ----------------------------
INSERT INTO `auction` VALUES (1, 8, 250000, 1, 2, '2021-12-24 09:52:58');

-- ----------------------------
-- Table structure for bidder
-- ----------------------------
DROP TABLE IF EXISTS `bidder`;
CREATE TABLE `bidder`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `projectID` int(11) NULL DEFAULT NULL,
  `bidder` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `chainId` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `timestamp` int(11) NULL DEFAULT NULL,
  `st_range` int(11) NULL DEFAULT NULL,
  `end_range` int(11) NULL DEFAULT NULL,
  `amount` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `tokenAddress` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `created_at` timestamp(0) NOT NULL DEFAULT current_timestamp(0),
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = MyISAM AUTO_INCREMENT = 9 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of bidder
-- ----------------------------
INSERT INTO `bidder` VALUES (6, 4, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', NULL, 1640425734, 4, 5, '1400000000000000000000', '0x0F6f1C32642cAC8d865FAF4e2ea87996f95515Cc', '2021-12-25 18:49:34');
INSERT INTO `bidder` VALUES (4, 4, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', NULL, 1640421414, 4, 5, '1000000000000000000000', '0x0F6f1C32642cAC8d865FAF4e2ea87996f95515Cc', '2021-12-25 18:47:24');
INSERT INTO `bidder` VALUES (5, 6, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', NULL, 1640422794, 4, 6, '1000000000000000000000', '0x0F6f1C32642cAC8d865FAF4e2ea87996f95515Cc', '2021-12-25 18:47:28');
INSERT INTO `bidder` VALUES (7, 8, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', NULL, 1640425809, 2, 5, '1300000000000000000000', '0x0F6f1C32642cAC8d865FAF4e2ea87996f95515Cc', '2021-12-25 18:50:57');
INSERT INTO `bidder` VALUES (8, 4, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', NULL, 1641429549, 3, 6, '1000000000000000000000', '0x0F6f1C32642cAC8d865FAF4e2ea87996f95515Cc', '2022-01-06 09:38:22');

-- ----------------------------
-- Table structure for block
-- ----------------------------
DROP TABLE IF EXISTS `block`;
CREATE TABLE `block`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `fromblock` int(11) NULL DEFAULT NULL,
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = MyISAM AUTO_INCREMENT = 4 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Fixed;

-- ----------------------------
-- Records of block
-- ----------------------------
INSERT INTO `block` VALUES (1, 9941451);
INSERT INTO `block` VALUES (2, 11761062);
INSERT INTO `block` VALUES (3, 0);

-- ----------------------------
-- Table structure for project
-- ----------------------------
DROP TABLE IF EXISTS `project`;
CREATE TABLE `project`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `auctionID` int(11) NULL DEFAULT NULL,
  `owner` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `projectName` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `crowdloan` tinyint(1) NULL DEFAULT NULL,
  `st_range` int(11) NULL DEFAULT NULL,
  `end_range` int(11) NULL DEFAULT NULL,
  `lastScore` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `totalScore` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `tokenAddr` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `projectState` int(11) NULL DEFAULT NULL,
  `chainId` int(11) NULL DEFAULT NULL,
  `lastBidder` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `referenceUrl` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `created_at` timestamp(0) NULL DEFAULT current_timestamp(0),
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 9 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of project
-- ----------------------------
INSERT INTO `project` VALUES (4, 1, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 'Project1', 0, 3, 6, '1000000000000000000000', '1000000000000000002400', '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 1, 4, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 'https://kelvpn.com', '2021-12-25 06:53:34');
INSERT INTO `project` VALUES (5, 1, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 'Project2', 0, 2, 7, '0', '0', '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 2, 4, '0x0000000000000000000000000', 'https://project2.com', '2021-12-25 07:21:11');
INSERT INTO `project` VALUES (6, 1, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 'Project3', 0, 3, 6, '1000', '1000', '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 1, 4, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 'https://project3.com', '2021-12-25 16:31:31');
INSERT INTO `project` VALUES (7, 1, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 'Project4', 0, 3, 5, '0', '0', '0xdDCB518ac5a11F92243AdA209951fcd6e0B18705', 1, 4, '0x0000000000000000000000000', 'https://project4.com', '2021-12-25 16:37:10');
INSERT INTO `project` VALUES (8, 1, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 'Project5', 0, 2, 5, '1300', '1300', '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 1, 4, '0xBBC6232725EAf504c53A09cFf63b1186BCAc6316', 'https://project5.com', '2021-12-25 17:03:16');

-- ----------------------------
-- Table structure for token
-- ----------------------------
DROP TABLE IF EXISTS `token`;
CREATE TABLE `token`  (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `chainId` int(11) NULL DEFAULT NULL,
  `tokenName` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `decimals` int(11) NULL DEFAULT NULL,
  `score` int(11) NULL DEFAULT NULL,
  `tokenType` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `ageRank` int(11) NULL DEFAULT NULL,
  `tokenAddress` varchar(255) CHARACTER SET utf8 COLLATE utf8_general_ci NULL DEFAULT NULL,
  `created_at` timestamp(0) NOT NULL DEFAULT current_timestamp(0),
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = MyISAM AUTO_INCREMENT = 11 CHARACTER SET = utf8 COLLATE = utf8_general_ci ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of token
-- ----------------------------
INSERT INTO `token` VALUES (2, 4, 'CELL-Rinkeby', 18, 10, '1', 100, '0x0F6f1C32642cAC8d865FAF4e2ea87996f95515Cc', '2021-12-30 05:38:17');
INSERT INTO `token` VALUES (4, 56, 'CELL-BSCTEST', 18, 10, '1', 0, '0xEE15815dbc19cea2811F87318a535078f4430E0e', '2021-12-30 05:40:46');
INSERT INTO `token` VALUES (10, 4, 'Test-token', 18, 10, '1', 0, '0x0F6f1C32642cAC8d865FAF4e2ea87996f95515Cc', '2022-01-06 08:30:21');

SET FOREIGN_KEY_CHECKS = 1;
