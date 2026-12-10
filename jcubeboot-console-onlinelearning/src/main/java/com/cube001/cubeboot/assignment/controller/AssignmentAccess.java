package com.cube001.cubeboot.assignment.controller;

import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.cube001.cubeboot.assignment.entity.Assignment;
import com.cube001.cubeboot.base.entity.Student;
import com.cube001.cubeboot.base.entity.Grade;
import com.cube001.cubeboot.base.entity.Profession;
import com.cube001.cubeboot.service.base.GradeService;
import com.cube001.cubeboot.service.base.ProfessionsService;
import com.cube001.cubeboot.service.assignment.dto.AssignmentDto;
import com.cube001.cubeboot.core.authorization.shiro.ShiroKit;
import com.cube001.cubeboot.core.exception.FriendException;
import com.cube001.cubeboot.course.entity.Course;
import com.cube001.cubeboot.course.entity.CourseJoin;
import com.cube001.cubeboot.service.base.StudentService;
import com.cube001.cubeboot.service.course.CourseJoinService;
import com.cube001.cubeboot.service.course.CourseService;
import java.util.List;
import java.util.Objects;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

@Component
public class AssignmentAccess {
    @Autowired private CourseService courseService;
    @Autowired private CourseJoinService courseJoinService;
    @Autowired private StudentService studentService;

    @Autowired private GradeService gradeService;
    @Autowired private ProfessionsService professionsService;

    public List<Profession> listProfessions() {
        return professionsService.selectList(new EntityWrapper<Profession>()
                .setSqlSelect("id", "name").eq("is_deleted", 0).orderBy("id"));
    }

    public void loadProfessionName(Assignment assignment) {
        if (assignment != null && Integer.valueOf(1).equals(assignment.getTeamCategory()) && assignment.getProfessionId() != null) {
            Profession profession = professionsService.selectById(assignment.getProfessionId());
            if (profession != null) assignment.setProfessionName(profession.getName());
        }
    }

    public void resolveAudience(AssignmentDto dto) {
        if (Integer.valueOf(1).equals(dto.getTeamCategory())) {
            Long professionId = dto.getProfessionId();
            // Older clients submit the class key. Translate through its actual profession.
            if (professionId == null && dto.getGradeId() != null) {
                Grade previousGrade = gradeService.selectById(dto.getGradeId());
                if (previousGrade != null) professionId = previousGrade.getProfessionId();
            }
            Profession profession = professionId == null ? null : professionsService.selectOne(
                    new EntityWrapper<Profession>().eq("id", professionId).eq("is_deleted", 0));
            if (profession == null) throw new FriendException("请选择有效的专业");
            dto.setProfessionId(profession.getId());
            dto.setGradeId(0L);
            dto.setGroupId(0L);
        } else if (Integer.valueOf(2).equals(dto.getTeamCategory()) && dto.getGroupId() != null && dto.getGroupId() > 0) {
            dto.setProfessionId(0L);
            dto.setGradeId(0L);
        } else {
            throw new FriendException("请选择有效的专业或课程小组");
        }
    }

    public boolean isSchoolStaff() {
        List<String> roles = ShiroKit.getRoles().roleNames;
        return roles.contains("admin") || roles.contains("school");
    }

    public void requireInstructor(Long courseId) {
        Course course = courseService.selectOne(new EntityWrapper<Course>()
                .eq("id", courseId).eq("is_deleted", 0));
        if (course == null || !(isSchoolStaff() || Objects.equals(course.getUserId(), ShiroKit.getUserId()))) {
            throw new FriendException("请选择您管理的课程");
        }
    }

    public Student requireRecipient(Assignment assignment) {
        Student student = studentService.selectOne(new EntityWrapper<Student>()
                .eq("user_id", ShiroKit.getUserId()).eq("is_deleted", 0));
        if (student == null || assignment == null) {
            throw new FriendException("未找到分配给您的作业");
        }
        EntityWrapper<CourseJoin> enrollment = new EntityWrapper<>();
        enrollment.eq("student_id", student.getId()).eq("course_id", assignment.getCourseId()).eq("is_deleted", 0);
        if (Integer.valueOf(1).equals(assignment.getTeamCategory())) {
            if (assignment.getProfessionId() == null || assignment.getProfessionId() <= 0 || !assignment.getProfessionId().equals(student.getProfessionId())) {
                throw new FriendException("该作业未布置给您所在的专业");
            }
        } else if (Integer.valueOf(2).equals(assignment.getTeamCategory()) && assignment.getGroupId() != null && assignment.getGroupId() > 0) {
            enrollment.eq("course_group_id", assignment.getGroupId());
        } else {
            throw new FriendException("该作业未布置给有效专业或小组");
        }
        if (courseJoinService.selectCount(enrollment) == 0) {
            throw new FriendException("未找到分配给您的课程作业");
        }
        return student;
    }
}
