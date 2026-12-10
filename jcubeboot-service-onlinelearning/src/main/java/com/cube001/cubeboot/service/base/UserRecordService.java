package com.cube001.cubeboot.service.base;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.baomidou.mybatisplus.service.IService;
import com.cube001.cubeboot.base.entity.UserRecord;
import com.cube001.cubeboot.service.base.dto.UserRecordDto;

/**
  * Copyright (C), 2026, 码迹项目组.
 * FileName: UserRecordService
 * 用户浏览记录Service
 *
 * @author 码迹项目组
 * @version 1.0
 * @date 2025/4/22 13:39
 */
public interface UserRecordService extends IService<UserRecord> {

    /**
     * 添加访问记录
     * @author 码迹项目组
     * @param visitor
     * @param areVisitor
     */
    void add(Long visitor,Long areVisitor);
    /**
     * 分页查询浏览记录
     * @author 码迹项目组
     * @param page
     * @param wrapper
     * @return
     */
    Page<UserRecordDto> searchPage(Page page, Wrapper<UserRecordDto> wrapper);
}
