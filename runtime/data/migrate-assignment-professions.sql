ALTER TABLE t_assignment ADD COLUMN IF NOT EXISTS profession_id BIGINT DEFAULT NULL AFTER grade_id;

DELIMITER //
BEGIN NOT ATOMIC
  DECLARE EXIT HANDLER FOR SQLEXCEPTION
  BEGIN
    ROLLBACK;
    RESIGNAL;
  END;
  START TRANSACTION;
  UPDATE t_assignment a
    JOIN t_base_grade g ON g.id = a.grade_id
    JOIN t_base_profession p ON p.id = g.profession_id AND p.is_deleted = 0
    SET a.profession_id = p.id
    WHERE a.team_category = 1 AND COALESCE(a.profession_id, 0) = 0;
  IF EXISTS (
    SELECT 1 FROM t_assignment a
      LEFT JOIN t_base_profession p ON p.id = a.profession_id AND p.is_deleted = 0
      WHERE a.team_category = 1 AND a.is_deleted = 0 AND p.id IS NULL
  ) THEN
    SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'An active assignment has no valid profession';
  END IF;
  COMMIT;
END//
DELIMITER ;
