package com.cube001.cubeboot.service.base.dto;

import lombok.Data;

import javax.validation.Valid;
import java.util.List;

/**
 * Copyright (C), 2026, 码迹项目组.
* FileName: ListTeacherDto.java
* 教师Dto：只为用来批量导入时验证List<TeachersDto>
 *
* @author 码迹项目组
* @date 2025/11/28 10:39
* @version 1.0
*/
@Data
public class ListTeacherDto {
    @Valid
    private List<TeachersDto> data;
}
