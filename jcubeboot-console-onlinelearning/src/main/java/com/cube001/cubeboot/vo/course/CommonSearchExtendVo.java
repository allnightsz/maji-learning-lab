package com.cube001.cubeboot.vo.course;

import com.cube001.cubeboot.core.dto.CommonSearchDto;
import lombok.Data;

/**
  * Copyright (C), 2026, 码迹项目组.
 * FileName: CommonSearchExtendUserIdVo
 * 分页组件扩展UserId
 *
 * @author 码迹项目组
 * @version 1.0
 * @date 2025/7/6 13:39
 */
@Data
public class CommonSearchExtendVo<T> extends CommonSearchDto<T> {

    /**状态*/
    private Integer status;
}
