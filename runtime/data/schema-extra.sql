CREATE TABLE IF NOT EXISTS t_ai_analysis_task (
    id CHAR(32) NOT NULL PRIMARY KEY,
    student_id BIGINT NOT NULL,
    course_id BIGINT NULL,
    task_type VARCHAR(64) NOT NULL,
    status VARCHAR(24) NOT NULL,
    progress INT NOT NULL DEFAULT 0,
    total_items INT NOT NULL DEFAULT 0,
    completed_items INT NOT NULL DEFAULT 0,
    error_message TEXT NULL,
    result MEDIUMTEXT NULL,
    creation_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    completion_time DATETIME NULL,
    INDEX student_result (student_id, task_type, status, completion_time),
    INDEX course_result (student_id, course_id, task_type, status, completion_time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
