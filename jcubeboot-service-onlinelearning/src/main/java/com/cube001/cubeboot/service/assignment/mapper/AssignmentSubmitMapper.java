package com.cube001.cubeboot.service.assignment.mapper;

import com.baomidou.mybatisplus.mapper.BaseMapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.cube001.cubeboot.assignment.entity.Assignment;
import com.cube001.cubeboot.assignment.entity.AssignmentSubmit;
import com.cube001.cubeboot.service.assignment.dto.AssignmentSubmitDto;
import com.cube001.cubeboot.service.assignment.dto.GetCountAssignmentSubmitDto;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Result;
import org.apache.ibatis.annotations.Results;
import com.cube001.cubeboot.service.assignment.dto.ListAssignmentSubmitDto;
import org.apache.ibatis.annotations.Select;
import org.mybatis.spring.annotation.MapperScan;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.List;


/**
 * <p>
 *  Mapper 接口
 *  作业提交详情mapper
 * </p>
 *
 * @author 码迹项目组
 * @since 2019-03-22
 */

public interface AssignmentSubmitMapper extends BaseMapper<AssignmentSubmit> {

    List<AssignmentSubmit> getAssignmentList(Page<AssignmentSubmit> page,@Param("id")Long id,@Param("courseId")Long courseId,  @Param("ew") Wrapper<AssignmentSubmit> wrapper);
    GetCountAssignmentSubmitDto getAssignmentId(@Param("assignmentid")Long assignmentid,@Param("courseid")Long courseid,@Param("ew") Wrapper<AssignmentSubmit> wrapper );

    /**
     * @description  获取所有为评分的作业列表
     * @author 码迹项目组
     * @date 2025/4/8 14:11
     * @return   list
     */
    List<AssignmentSubmit> getNoScoreList();

    @Select({"<script>",
             "SELECT a.id, a.assignment_id, a.student_id, a.training_id, a.creation_time,",
             "s.name AS bs_name, s.code AS bs_code, s.img_url AS bs_img_url, w.title AS am_title",
             "FROM t_assignment_submit a",
             "JOIN t_assignment w ON w.id=a.assignment_id AND w.is_deleted=0",
             "JOIN t_base_course c ON c.id=w.course_id AND c.is_deleted=0",
             "JOIN t_base_student s ON s.id=a.student_id AND s.is_deleted=0",
             "WHERE a.is_deleted=0 AND COALESCE(a.whether_score,0)=0",
             "<if test='instructorId != null'> AND c.user_id=#{instructorId}</if>",
             "ORDER BY a.creation_time DESC, a.id DESC",
             "</script>"})
    @Results({
            @Result(property="id", column="id", id=true),
            @Result(property="assignmentId", column="assignment_id"),
            @Result(property="studentId", column="student_id"),
            @Result(property="trainingId", column="training_id"),
            @Result(property="creationTime", column="creation_time"),
            @Result(property="assignment.title", column="am_title"),
            @Result(property="student.name", column="bs_name"),
            @Result(property="student.code", column="bs_code"),
            @Result(property="student.imgUrl", column="bs_img_url")
    })
    List<ListAssignmentSubmitDto> pendingForInstructor(@Param("instructorId") Long instructorId);

    /**
     * 通过编号获取作业提交详情及代码
     * @author 码迹项目组
     * @param id
     * @return
     */
    AssignmentSubmitDto getEntityWithCode(@Param("id")Long id);

    /**
     * @description 根据提交作业id获取作业和学生信息
     * @author 码迹项目组
     * @date 2025/7/4 15:36
     * @param id
     * @return
     */
    AssignmentSubmit getStudentAndAssignmentById(Long id);
}
