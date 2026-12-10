package com.cube001.cubeboot.service.community.dto;

import lombok.Data;

import java.util.Date;

/**
  * Copyright (C), 2026, 码迹项目组.
 * FileName: SignRecordDto
 * 签到记录Dto
 *
 * @author 码迹项目组
 * @version 1.0
 * @date 2025/3/21 11:15
 */
@Data
public class SignRecordDto {
    private Long id;
    private String studentName;
    private String gradeName;
    private Long professionId;
    private String professionName;
    private Date signTime;
    private Integer count;
}
