-- 码迹业务库。由当前工程实体及映射文件整理。

SET NAMES utf8mb4;

CREATE TABLE IF NOT EXISTS `t_approve` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `link_id` BIGINT DEFAULT 0,
  `category` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_assignment` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `course_id` BIGINT DEFAULT 0,
  `year` VARCHAR(255) DEFAULT NULL,
  `grade_id` BIGINT DEFAULT 0,
  `profession_id` BIGINT DEFAULT NULL,
  `title` VARCHAR(255) DEFAULT NULL,
  `summary` MEDIUMTEXT,
  `sort` INT DEFAULT 0,
  `submit_number` INT DEFAULT 0,
  `duplicate_checking` DATETIME(3) DEFAULT NULL,
  `no_score` INT DEFAULT 0,
  `group_id` BIGINT DEFAULT 0,
  `team_category` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_course_id` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_assignment_resource` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `assignment_id` BIGINT DEFAULT 0,
  `name` VARCHAR(255) DEFAULT NULL,
  `url` VARCHAR(255) DEFAULT NULL,
  `sort` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_assignment_submit` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `assignment_id` BIGINT DEFAULT 0,
  `student_id` BIGINT DEFAULT 0,
  `score` INT DEFAULT 0,
  `recommend` INT DEFAULT 0,
  `training_id` BIGINT DEFAULT 0,
  `record_data` MEDIUMTEXT,
  `whether_score` TINYINT(1) DEFAULT 0,
  `code_similarity` VARCHAR(255) DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`),
  KEY `idx_training_id` (`training_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_recommend_work` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `student_id` BIGINT DEFAULT 0,
  `assignment_submit_id` BIGINT DEFAULT 0,
  `title` VARCHAR(255) DEFAULT NULL,
  `like` INT DEFAULT 0,
  `sort` INT DEFAULT 0,
  `code_id` BIGINT DEFAULT 0,
  `frok` INT DEFAULT 0,
  `code_view_count` INT DEFAULT 0,
  `page_view_count` INT DEFAULT 0,
  `file_type` INT DEFAULT 0,
  `code_file_folder` MEDIUMTEXT,
  `recommender_name` VARCHAR(255) DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_library` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `js_library` MEDIUMTEXT,
  `css_library` MEDIUMTEXT,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_courseability` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `ability_id` BIGINT DEFAULT 0,
  `course_id` BIGINT DEFAULT 0,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_course_id` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_grade` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `year` VARCHAR(255) DEFAULT NULL,
  `school_length` VARCHAR(255) DEFAULT NULL,
  `counsellor` VARCHAR(255) DEFAULT NULL,
  `profession_id` BIGINT DEFAULT 0,
  `in_school` TINYINT(1) DEFAULT 0,
  `start_date` DATETIME(3) DEFAULT NULL,
  `graduate_date` DATETIME(3) DEFAULT NULL,
  `class_size` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_label` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `pinyin` VARCHAR(255) DEFAULT NULL,
  `type` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_label_content` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `type` INT DEFAULT 0,
  `label_id` BIGINT DEFAULT 0,
  `link_id` BIGINT DEFAULT 0,
  `sort` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_profession` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `sort` INT DEFAULT 0,
  `code` VARCHAR(255) DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_reward_punish_category` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `number` VARCHAR(255) DEFAULT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `school_id` BIGINT DEFAULT 0,
  `type` VARCHAR(255) DEFAULT NULL,
  `level` VARCHAR(255) DEFAULT NULL,
  `logo` VARCHAR(255) DEFAULT NULL,
  `desc` MEDIUMTEXT,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_student` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(255) DEFAULT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `grade_id` BIGINT DEFAULT 0,
  `sex` VARCHAR(255) DEFAULT NULL,
  `contact` VARCHAR(255) DEFAULT NULL,
  `birthday` DATETIME(3) DEFAULT NULL,
  `email` VARCHAR(255) DEFAULT NULL,
  `profession_id` BIGINT DEFAULT 0,
  `address` VARCHAR(255) DEFAULT NULL,
  `nation` VARCHAR(255) DEFAULT NULL,
  `nationality` VARCHAR(255) DEFAULT NULL,
  `politics` VARCHAR(255) DEFAULT NULL,
  `education` VARCHAR(255) DEFAULT NULL,
  `idnumber` VARCHAR(255) DEFAULT NULL,
  `schooling_length` VARCHAR(255) DEFAULT NULL,
  `img_url` VARCHAR(255) DEFAULT NULL,
  `linkman` VARCHAR(255) DEFAULT NULL,
  `linkman_contact` VARCHAR(255) DEFAULT NULL,
  `linkman_relation` VARCHAR(255) DEFAULT NULL,
  `continuous_day` INT DEFAULT 0,
  `max_day` INT DEFAULT 0,
  `integral_score` INT DEFAULT 0,
  `user_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_studentHonor` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `student_id` BIGINT DEFAULT 0,
  `master_url` VARCHAR(255) DEFAULT NULL,
  `thumbnail_url` VARCHAR(255) DEFAULT NULL,
  `abstract` MEDIUMTEXT,
  `reward_punish_category_id` BIGINT DEFAULT 0,
  `school_year` VARCHAR(255) DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_studentPicture` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `studentId` BIGINT DEFAULT 0,
  `imgUrl` VARCHAR(255) DEFAULT NULL,
  `abstract` MEDIUMTEXT,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_teacher` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(255) DEFAULT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `car_no` VARCHAR(255) DEFAULT NULL,
  `contact` VARCHAR(255) DEFAULT NULL,
  `wechat` VARCHAR(255) DEFAULT NULL,
  `email` VARCHAR(255) DEFAULT NULL,
  `sex` VARCHAR(255) DEFAULT NULL,
  `type` INT DEFAULT 0,
  `img_url` VARCHAR(255) DEFAULT NULL,
  `user_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_user_record` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `visitor` BIGINT DEFAULT 0,
  `are_visitor` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_community_plate` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `sort` INT DEFAULT 0,
  `summary` MEDIUMTEXT,
  `roles` VARCHAR(255) DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_community_theme` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `plate` BIGINT DEFAULT 0,
  `click` INT DEFAULT 0,
  `comment_number` INT DEFAULT 0,
  `title` VARCHAR(255) DEFAULT NULL,
  `content` MEDIUMTEXT,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_integral_score` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `num` INT DEFAULT 0,
  `issue_time` DATETIME(3) DEFAULT NULL,
  `end_time` DATETIME(3) DEFAULT NULL,
  `remark` MEDIUMTEXT,
  `student_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_sign_record` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `sign_time` DATETIME(3) DEFAULT NULL,
  `grade_name` VARCHAR(255) DEFAULT NULL,
  `grade_id` BIGINT DEFAULT 0,
  `student_id` BIGINT DEFAULT 0,
  `student_name` VARCHAR(255) DEFAULT NULL,
  `user_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`),
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_edition` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `displayName` VARCHAR(255) DEFAULT NULL,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` VARCHAR(255) DEFAULT NULL,
  `lastModificationTime` DATETIME(3) DEFAULT NULL,
  `lastModefierUserId` VARCHAR(255) DEFAULT NULL,
  `isDeleted` TINYINT(1) DEFAULT 0,
  `deleterUserId` VARCHAR(255) DEFAULT NULL,
  `deletionTime` DATETIME(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_feature` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `value` VARCHAR(255) DEFAULT NULL,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` BIGINT DEFAULT 0,
  `editionId` INT DEFAULT 0,
  `tenantId` BIGINT DEFAULT 0,
  `discriminator` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_org` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `tenantId` BIGINT DEFAULT 0,
  `parentId` INT DEFAULT 0,
  `code` VARCHAR(255) DEFAULT NULL,
  `displayName` VARCHAR(255) DEFAULT NULL,
  `oType` INT DEFAULT 0,
  `areaCode` VARCHAR(255) DEFAULT NULL,
  `deep` INT DEFAULT 0,
  `managerUserId` BIGINT DEFAULT 0,
  `parentManagerUserId` BIGINT DEFAULT 0,
  `assitantUserId` BIGINT DEFAULT 0,
  `indexNum` INT DEFAULT 0,
  `extend1` VARCHAR(255) DEFAULT NULL,
  `extend2` VARCHAR(255) DEFAULT NULL,
  `extend3` VARCHAR(255) DEFAULT NULL,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` VARCHAR(255) DEFAULT NULL,
  `lastModificationTime` DATETIME(3) DEFAULT NULL,
  `lastModefierUserId` VARCHAR(255) DEFAULT NULL,
  `isDeleted` TINYINT(1) DEFAULT 0,
  `deleterUserId` VARCHAR(255) DEFAULT NULL,
  `deletionTime` DATETIME(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_permission` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `displayName` VARCHAR(255) DEFAULT NULL,
  `description` MEDIUMTEXT,
  `isGrantedByDefault` TINYINT(1) DEFAULT 0,
  `multiTenancySides` VARCHAR(255) DEFAULT NULL,
  `featureDependency` MEDIUMTEXT,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` VARCHAR(255) DEFAULT NULL,
  `lastModificationTime` DATETIME(3) DEFAULT NULL,
  `lastModefierUserId` VARCHAR(255) DEFAULT NULL,
  `isDeleted` TINYINT(1) DEFAULT 0,
  `deleterUserId` VARCHAR(255) DEFAULT NULL,
  `deletionTime` DATETIME(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_permissionrelation` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `isGranted` TINYINT(1) DEFAULT 0,
  `roleId` INT DEFAULT 0,
  `userId` BIGINT DEFAULT 0,
  `tenant_id` BIGINT DEFAULT 0,
  `groupId` INT DEFAULT 0,
  `isPerventSub` TINYINT(1) DEFAULT 0,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` VARCHAR(255) DEFAULT NULL,
  `data_type` INT DEFAULT 0,
  KEY `idx_roleId` (`roleId`),
  KEY `idx_userId` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_role` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `tenantId` BIGINT DEFAULT 0,
  `name` VARCHAR(255) DEFAULT NULL,
  `displayName` VARCHAR(255) DEFAULT NULL,
  `isStatis` TINYINT(1) DEFAULT 0,
  `isDefault` TINYINT(1) DEFAULT 0,
  `isDeleted` TINYINT(1) DEFAULT 0,
  `multiTenancySides` INT DEFAULT 0,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` VARCHAR(255) DEFAULT NULL,
  `lastModificationTime` DATETIME(3) DEFAULT NULL,
  `lastModefierUserId` VARCHAR(255) DEFAULT NULL,
  `deleterUserId` VARCHAR(255) DEFAULT NULL,
  `deletionTime` DATETIME(3) DEFAULT NULL,
  `disableTenantFilter` TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_tenant` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `displayName` VARCHAR(255) DEFAULT NULL,
  `active` TINYINT(1) DEFAULT 0,
  `domain` VARCHAR(255) DEFAULT NULL,
  `editionId` INT DEFAULT 0,
  `connectionString` MEDIUMTEXT,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` VARCHAR(255) DEFAULT NULL,
  `lastModificationTime` DATETIME(3) DEFAULT NULL,
  `lastModefierUserId` VARCHAR(255) DEFAULT NULL,
  `deleterUserId` VARCHAR(255) DEFAULT NULL,
  `deletionTime` DATETIME(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_user` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `tenantid` INT DEFAULT 0,
  `userType` INT DEFAULT 0,
  `name` VARCHAR(255) DEFAULT NULL,
  `surname` VARCHAR(255) DEFAULT NULL,
  `userName` VARCHAR(255) DEFAULT NULL,
  `password` VARCHAR(255) DEFAULT NULL,
  `emailAddress` VARCHAR(255) DEFAULT NULL,
  `emailConfirmed` TINYINT(1) DEFAULT 0,
  `emailConfirmationCode` VARCHAR(255) DEFAULT NULL,
  `passwordResetCode` VARCHAR(255) DEFAULT NULL,
  `lastLoginTime` DATETIME(3) DEFAULT NULL,
  `active` TINYINT(1) DEFAULT 0,
  `lockoutEndDateUtc` DATETIME(3) DEFAULT NULL,
  `accessFailedCount` INT DEFAULT 0,
  `lockoutEnabled` TINYINT(1) DEFAULT 0,
  `phoneNumber` VARCHAR(255) DEFAULT NULL,
  `phoneNumberConfirmed` TINYINT(1) DEFAULT 0,
  `securityStamp` VARCHAR(255) DEFAULT NULL,
  `twoFactorEnabled` TINYINT(1) DEFAULT 0,
  `qq` VARCHAR(255) DEFAULT NULL,
  `userPic` VARCHAR(255) DEFAULT NULL,
  `weiXin` VARCHAR(255) DEFAULT NULL,
  `idCard` VARCHAR(255) DEFAULT NULL,
  `sex` INT DEFAULT 0,
  `shouldChangePasswordOnNextLogin` TINYINT(1) DEFAULT 0,
  `areaCode` VARCHAR(255) DEFAULT NULL,
  `openId` VARCHAR(255) DEFAULT NULL,
  `unionId` VARCHAR(255) DEFAULT NULL,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` VARCHAR(255) DEFAULT NULL,
  `lastModificationTime` DATETIME(3) DEFAULT NULL,
  `lastModefierUserId` VARCHAR(255) DEFAULT NULL,
  `isDelete` TINYINT(1) DEFAULT 0,
  `deleterUserId` VARCHAR(255) DEFAULT NULL,
  `deletionTime` DATETIME(3) DEFAULT NULL,
  `alipayAccount` VARCHAR(255) DEFAULT NULL,
  UNIQUE KEY `tenant_username` (`tenantid`, `userName`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_user_login` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `login_time` DATETIME(3) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_userOrg` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `tenantId` INT DEFAULT 0,
  `userId` BIGINT DEFAULT 0,
  `orgId` INT DEFAULT 0,
  `title` VARCHAR(255) DEFAULT NULL,
  `indexNum` INT DEFAULT 0,
  `isMain` TINYINT(1) DEFAULT 0,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creatorUserId` VARCHAR(255) DEFAULT NULL,
  KEY `idx_userId` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_userRole` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `userId` BIGINT DEFAULT 0,
  `roleId` INT DEFAULT 0,
  `tenantId` INT DEFAULT 0,
  `creationTime` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `curetorUserId` BIGINT DEFAULT 0,
  KEY `idx_userId` (`userId`),
  KEY `idx_roleId` (`roleId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_dictionary` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `code` VARCHAR(255) DEFAULT NULL,
  `description` MEDIUMTEXT
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_dictionary_item` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `code` VARCHAR(255) DEFAULT NULL,
  `dictionary_id` INT DEFAULT 0,
  `sort` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_captchalog` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `code` VARCHAR(255) DEFAULT NULL,
  `duration` INT DEFAULT 0,
  `modulename` VARCHAR(255) DEFAULT NULL,
  `ip` VARCHAR(255) DEFAULT NULL,
  `phone` VARCHAR(255) DEFAULT NULL,
  `sendtime` DATETIME(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_notification_history` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `message_body` MEDIUMTEXT,
  `success` TINYINT(1) DEFAULT 0,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `type` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_notification_message` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `senderId` BIGINT DEFAULT 0,
  `receiverId` BIGINT DEFAULT 0,
  `receiveTime` DATETIME(3) DEFAULT NULL,
  `readFlag` TINYINT(1) DEFAULT 0,
  `messageId` BIGINT DEFAULT 0,
  `isDeleted` TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_notification_messagetext` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `senderId` BIGINT DEFAULT 0,
  `sendTime` DATETIME(3) DEFAULT NULL,
  `messageText` MEDIUMTEXT,
  `title` VARCHAR(255) DEFAULT NULL,
  `receiveType` INT DEFAULT 0,
  `receiveId` VARCHAR(255) DEFAULT NULL,
  `receiveCount` INT DEFAULT 0,
  `receiveSuccessCount` INT DEFAULT 0,
  `readCount` INT DEFAULT 0,
  `isDelete` TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_notification_module` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `group_name` VARCHAR(255) DEFAULT NULL,
  `moduleName` VARCHAR(255) DEFAULT NULL,
  `display_name` VARCHAR(255) DEFAULT NULL,
  `is_user_can_setting` TINYINT(1) DEFAULT 0,
  `is_display` TINYINT(1) DEFAULT 0,
  `isEnable` TINYINT(1) DEFAULT 0,
  `isDeleted` TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_notification_platform` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `moduleName` VARCHAR(255) DEFAULT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `remoteTemplateId` VARCHAR(255) DEFAULT NULL,
  `isLocal` TINYINT(1) DEFAULT 0,
  `localTemplate` MEDIUMTEXT,
  `signName` VARCHAR(255) DEFAULT NULL,
  `option` MEDIUMTEXT,
  `variableRelation` MEDIUMTEXT,
  `isDeleted` TINYINT(1) DEFAULT 0,
  `isEnable` TINYINT(1) DEFAULT 0,
  `type` VARCHAR(255) DEFAULT NULL,
  `is_default_select` TINYINT(1) DEFAULT 0,
  `is_user_can_setting` TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_notification_template` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `moduleName` VARCHAR(255) DEFAULT NULL,
  `platformType` INT DEFAULT 0,
  `platform` VARCHAR(255) DEFAULT NULL,
  `platformTemplateId` VARCHAR(255) DEFAULT NULL,
  `signName` VARCHAR(255) DEFAULT NULL,
  `localTemplate` MEDIUMTEXT,
  `localTemplateEnable` TINYINT(1) DEFAULT 0,
  `variableRelation` MEDIUMTEXT,
  `option` MEDIUMTEXT,
  `isEnable` TINYINT(1) DEFAULT 0,
  `isDeleted` TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_notification_usersetting` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `userId` BIGINT DEFAULT 0,
  `moduleName` VARCHAR(255) DEFAULT NULL,
  `platformType` VARCHAR(255) DEFAULT NULL,
  `status` TINYINT(1) DEFAULT 0,
  KEY `idx_userId` (`userId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_data_permission` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `role_id` INT DEFAULT 0,
  `table` VARCHAR(255) DEFAULT NULL,
  `data_type` INT DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_table_condition` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `table` VARCHAR(255) DEFAULT NULL,
  `condition` MEDIUMTEXT,
  `data_type` INT DEFAULT 0,
  `type` INT DEFAULT 0,
  `def` TINYINT(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_base_course` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `category` VARCHAR(255) DEFAULT NULL,
  `name` VARCHAR(255) DEFAULT NULL,
  `complexity` INT DEFAULT 0,
  `stage` VARCHAR(255) DEFAULT NULL,
  `summary` MEDIUMTEXT,
  `logo` VARCHAR(255) DEFAULT NULL,
  `type` INT DEFAULT 0,
  `exercise_number` INT DEFAULT 0,
  `join_number` INT DEFAULT 0,
  `code` VARCHAR(255) DEFAULT NULL,
  `comment_number` INT DEFAULT 0,
  `author` VARCHAR(255) DEFAULT NULL,
  `recommend_degree` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_course_collect` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `course_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`),
  KEY `idx_course_id` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_course_group` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `course_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_course_id` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_course_join` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `course_id` BIGINT DEFAULT 0,
  `student_id` BIGINT DEFAULT 0,
  `join_exercise` INT DEFAULT 0,
  `course_group_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_course_id` (`course_id`),
  KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_course_path` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `category` VARCHAR(255) DEFAULT NULL,
  `course_id` BIGINT DEFAULT 0,
  `sort` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_course_id` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_exercise` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `course_id` BIGINT DEFAULT 0,
  `name` VARCHAR(255) DEFAULT NULL,
  `knowledge` MEDIUMTEXT,
  `category` VARCHAR(255) DEFAULT NULL,
  `complexity` INT DEFAULT 0,
  `sort` INT DEFAULT 0,
  `logo` VARCHAR(255) DEFAULT NULL,
  `join_number` INT DEFAULT 0,
  `content` MEDIUMTEXT,
  `type` INT DEFAULT 0,
  `file_type` INT DEFAULT 0,
  `mock_data` MEDIUMTEXT,
  `have_code` TINYINT(1) DEFAULT 0,
  `code_id` BIGINT DEFAULT 0,
  `author` VARCHAR(255) DEFAULT NULL,
  `recommend_degree` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`),
  KEY `idx_course_id` (`course_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_exercise_join` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `exercise_id` BIGINT DEFAULT 0,
  `student_id` BIGINT DEFAULT 0,
  `join_report` MEDIUMTEXT,
  `training_id` BIGINT DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_exercise_id` (`exercise_id`),
  KEY `idx_student_id` (`student_id`),
  KEY `idx_training_id` (`training_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_exercise_join_record` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `student_id` BIGINT DEFAULT 0,
  `exercise_join_id` BIGINT DEFAULT 0,
  `minute` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`),
  KEY `idx_exercise_join_id` (`exercise_join_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_exercise_join_report` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `content` MEDIUMTEXT,
  `private_report` TINYINT(1) DEFAULT 0,
  `exercise_join_id` BIGINT DEFAULT 0,
  `comment_number` INT DEFAULT 0,
  `click_number` INT DEFAULT 0,
  `word_number` INT DEFAULT 0,
  `like_number` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_exercise_join_id` (`exercise_join_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_exercise_resource` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `exercise_id` BIGINT DEFAULT 0,
  `name` VARCHAR(255) DEFAULT NULL,
  `url` VARCHAR(255) DEFAULT NULL,
  `sort` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_exercise_id` (`exercise_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_join_course_path` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `student_id` BIGINT DEFAULT 0,
  `study_number` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `f_directory` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) DEFAULT NULL,
  `parent_id` BIGINT DEFAULT 0,
  `user_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `f_file_resource` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `name` VARCHAR(255) DEFAULT NULL,
  `size` VARCHAR(255) DEFAULT NULL,
  `type` VARCHAR(255) DEFAULT NULL,
  `sort` INT DEFAULT 0,
  `path` VARCHAR(255) DEFAULT NULL,
  `directory_id` BIGINT DEFAULT 0,
  `reserve` VARCHAR(255) DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_comment` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `user_name` VARCHAR(255) DEFAULT NULL,
  `content` MEDIUMTEXT,
  `like_number` INT DEFAULT 0,
  `category` INT DEFAULT 0,
  `link_id` BIGINT DEFAULT 0,
  `reply` TINYINT(1) DEFAULT 0,
  `reply_user_id` BIGINT DEFAULT 0,
  `reply_user_name` VARCHAR(255) DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_comment_like` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `comment_id` BIGINT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_code` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `js_library` MEDIUMTEXT,
  `css_library` MEDIUMTEXT,
  `html` MEDIUMTEXT,
  `html_config` MEDIUMTEXT,
  `js` MEDIUMTEXT,
  `js_config` MEDIUMTEXT,
  `css` MEDIUMTEXT,
  `css_config` MEDIUMTEXT,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_code_similarity` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `submitter_work_id` BIGINT DEFAULT 0,
  `comparator_work_id` BIGINT DEFAULT 0,
  `similarity` VARCHAR(255) DEFAULT NULL,
  `assignment_id` BIGINT DEFAULT 0,
  `student_id` BIGINT DEFAULT 0,
  `plagiarize` TINYINT(1) DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_training` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) DEFAULT NULL,
  `summary` MEDIUMTEXT,
  `type` VARCHAR(255) DEFAULT NULL,
  `training_path_id` BIGINT DEFAULT 0,
  `private_or_not` TINYINT(1) DEFAULT 0,
  `student_id` BIGINT DEFAULT 0,
  `code_id` BIGINT DEFAULT 0,
  `like_number` INT DEFAULT 0,
  `difficult_level` INT DEFAULT 0,
  `can_edit` TINYINT(1) DEFAULT 0,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `t_training_path` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `title` VARCHAR(255) DEFAULT NULL,
  `parent_id` BIGINT DEFAULT 0,
  `student_id` BIGINT DEFAULT 0,
  `system` TINYINT(1) DEFAULT 0,
  `sort` INT DEFAULT 0,
  `is_deleted` TINYINT(1) DEFAULT 0,
  `deleter_user_id` VARCHAR(255) DEFAULT NULL,
  `deletion_time` DATETIME(3) DEFAULT NULL,
  `last_modification_time` DATETIME(3) DEFAULT NULL,
  `last_modefier_user_id` VARCHAR(255) DEFAULT NULL,
  `creation_time` DATETIME(3) DEFAULT CURRENT_TIMESTAMP(3),
  `creator_user_id` VARCHAR(255) DEFAULT NULL,
  `tenant_id` VARCHAR(255) DEFAULT NULL,
  KEY `idx_student_id` (`student_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sys_user_wechat` (
  `id` BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `user_id` BIGINT DEFAULT 0,
  `subscribe` TINYINT(1) DEFAULT 0,
  `open_id` VARCHAR(255) DEFAULT NULL,
  `nickname` VARCHAR(255) DEFAULT NULL,
  `sex` VARCHAR(255) DEFAULT NULL,
  `language` VARCHAR(255) DEFAULT NULL,
  `city` VARCHAR(255) DEFAULT NULL,
  `province` VARCHAR(255) DEFAULT NULL,
  `country` VARCHAR(255) DEFAULT NULL,
  `head_img_url` VARCHAR(255) DEFAULT NULL,
  `union_id` VARCHAR(255) DEFAULT NULL,
  `remark` MEDIUMTEXT,
  KEY `idx_user_id` (`user_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE VIEW IF NOT EXISTS `t_base_training_path` AS SELECT * FROM `t_training_path`;
