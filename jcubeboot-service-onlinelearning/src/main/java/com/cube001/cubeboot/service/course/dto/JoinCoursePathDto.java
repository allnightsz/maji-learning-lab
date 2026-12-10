package com.cube001.cubeboot.service.course.dto;

import lombok.Data;

/**
  * Copyright (C), 2026, 码迹项目组.
 * FileName: [文件名]
 * 类的详细说明
 *
 * @author 码迹项目组
 * @version 1.0
 * @date 2025/3/14 17:27
 */
@Data
public class JoinCoursePathDto {
    private Long id;
    private Long studentId;
    private Integer studyNumber;
    private String code;
    private String name;
    private String gradename;
    private String professionName;
    private String creationTime;
    private Integer finishNumber;
}
