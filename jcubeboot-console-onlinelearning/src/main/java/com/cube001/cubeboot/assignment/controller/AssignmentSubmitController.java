package com.cube001.cubeboot.assignment.controller;


import com.baomidou.mybatisplus.annotations.SqlParser;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.cube001.cubeboot.assignment.entity.Assignment;
import com.cube001.cubeboot.assignment.entity.AssignmentSubmit;
import com.cube001.cubeboot.assignment.entity.AssignmentSubmitWithCode;
import com.cube001.cubeboot.base.entity.Student;
import com.cube001.cubeboot.core.authorization.shiro.ShiroKit;
import com.cube001.cubeboot.core.domain.IApplicationService;
import com.cube001.cubeboot.core.domain.tenant.TenantFliter;
import com.cube001.cubeboot.core.domain.tenant.TenantIdUtil;
import com.cube001.cubeboot.core.dto.CommonSearchDto;
import com.cube001.cubeboot.core.exception.FriendException;
import com.cube001.cubeboot.core.validateGroup.EditChecks;
import com.cube001.cubeboot.service.assignment.AssignmentService;
import com.cube001.cubeboot.service.assignment.AssignmentSubmitService;
import com.cube001.cubeboot.service.assignment.dto.*;
import com.cube001.cubeboot.service.base.StudentService;
import com.cube001.cubeboot.service.training.CodeService;
import com.cube001.cubeboot.service.training.TrainingService;
import com.cube001.cubeboot.service.training.dto.*;
import com.cube001.cubeboot.training.entity.Code;
import com.cube001.cubeboot.training.entity.Training;
import com.cube001.cubeboot.websocket.WebSocket;
import io.swagger.annotations.Api;
import io.swagger.annotations.ApiOperation;
import org.apache.shiro.authz.annotation.RequiresPermissions;
import org.apache.shiro.authz.annotation.Logical;
import com.cube001.cubeboot.service.assignment.mapper.AssignmentSubmitMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.EnableAsync;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import javax.validation.groups.Default;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Copyright (C), 2018 - 2019, ZhengZho uChuangZhi. Co., Ltd
 * FileName:
 * 类的详细说明
 * 提交作业详情
 *
 * @author 码迹项目组
 * @version 1.0
 * @date 2025/3/22 13:14
 */


@Api(value = "assignmentSubmit Controller ", description = "作业提交 Controller")
@RestController
@RequestMapping("${cubeboot.app-manager-path}/assignmentsubmit")
@RequiresPermissions("assignmentsubmit")
@EnableAsync
public class AssignmentSubmitController implements IApplicationService {

    @Autowired
    private AssignmentSubmitService assignmentSubmitService;
    @Autowired
    private AssignmentAccess assignmentAccess;
    @Autowired
    private AssignmentSubmitMapper assignmentSubmitMapper;

    // The embedded editor posts assignment_id. Existing API clients use assignmentId.
    public static class SubmissionRequest extends AssignmentSubmitWithCode {
        public void setAssignment_id(Long id) { setAssignmentId(id); }
    }

    private Assignment activeAssignment(Long id) {
        Assignment assignment = assignmentService.selectOne(new EntityWrapper<Assignment>().eq("id", id).eq("is_deleted", 0));
        if (assignment == null) throw new FriendException("未找到这份作业");
        return assignment;
    }

    private AssignmentSubmit existingSubmission(Long id) {
        AssignmentSubmit submission = assignmentSubmitService.selectOne(new EntityWrapper<AssignmentSubmit>().eq("id", id).eq("is_deleted", 0));
        if (submission == null) throw new FriendException("未找到这份提交");
        return submission;
    }

    private AssignmentSubmit ownSubmission(Long assignmentId) {
        Student student = assignmentAccess.requireRecipient(activeAssignment(assignmentId));
        AssignmentSubmit submission = assignmentSubmitService.selectOne(new EntityWrapper<AssignmentSubmit>()
                .eq("assignment_id", assignmentId).eq("student_id", student.getId()).eq("is_deleted", 0));
        if (submission == null) throw new FriendException("您尚未提交此作业");
        return submission;
    }

    @Autowired
    private AssignmentSubmitConverter assignmentSubmitConverter;
    @Autowired
    private StudentService studentService;
    @Autowired
    private TrainingService trainingService;
    @Autowired
    private TrainingConverter trainingConverter;
    @Autowired
    private AssignmentService assignmentService;
    @Autowired
    private CodeService codeService;
    @Autowired
    private CodeConverter codeConverter;

    @ApiOperation(value = "搜索/分页展示", notes = "作业提交的分页展示")
    @RequestMapping(value = "page", method = RequestMethod.POST)
    @RequiresPermissions("assignmentsubmit:page")
    public Page<ListAssignmentSubmitDto> page(@RequestBody AssignmentCommenSearchDto<AssignmentSubmit> searchDto) {
        if (searchDto.getForm() == null || searchDto.getForm().get("id") == null) {
            throw new FriendException("请从作业列表选择一份作业");
        }
        Long assignmentId = Long.valueOf(searchDto.getForm().get("id").toString());
        Assignment selected = activeAssignment(assignmentId);
        assignmentAccess.requireInstructor(selected.getCourseId());
        Map<String, String> map = new HashMap<>();
        map.put("id", "am.");
        map.put("score", "ams.");
        map.put("creation_time", "ams.");
        Wrapper<AssignmentSubmit> wrapper = searchDto.formToEntityWrapperWithSearch(new String[]{"name", "code"}, "bs.", map);
        applyAudience(wrapper, selected);
        if (Boolean.TRUE.equals(searchDto.isSubmit())) wrapper.isNotNull("ams.id");
        if (Boolean.FALSE.equals(searchDto.isSubmit())) wrapper.isNull("ams.id");
        Page<AssignmentSubmit> assignmentSubmitList = assignmentSubmitService.getAssignmentSubmitList(
                searchDto.getPlusPage(), assignmentId, selected.getCourseId(), wrapper);
        return assignmentSubmitConverter.pageEntityToDto(assignmentSubmitList);

    }

    @ApiOperation(value = "编辑", notes = "作业提交 编辑分数")
    @RequestMapping(value = "editscore", method = RequestMethod.POST)
    @RequiresPermissions("assignmentsubmit:edit")
    @Transactional(rollbackFor = Exception.class)
    public void editscore(@RequestParam("id") Long sid, @RequestParam("score") Integer score) {
        if (score == null || score < 0 || score > 100) throw new FriendException("评分范围为 0 到 100 分");
        AssignmentSubmit submission = assignmentSubmitService.selectOne(new EntityWrapper<AssignmentSubmit>()
                .eq("id", sid).eq("is_deleted", 0).last("FOR UPDATE"));
        if (submission == null) throw new FriendException("未找到这份提交");
        assignmentAccess.requireInstructor(activeAssignment(submission.getAssignmentId()).getCourseId());
        assignmentSubmitService.editorScore(sid, score);
    }

    @ApiOperation(value = "编辑", notes = "作业提交 设为推荐")
    @RequestMapping(value = "editrecommend", method = RequestMethod.GET)
    @RequiresPermissions("assignmentsubmit:get")
    public void editaddRecommend(@RequestParam("id") Long sid) {
        assignmentSubmitService.editorRecommend(sid);
    }

    @ApiOperation(value = "编辑", notes = "作业提交 取消设为推荐")
    @RequestMapping(value = "editdelRecommend", method = RequestMethod.GET)
    @RequiresPermissions("assignmentsubmit:get")
    public void editdelRecommend(@RequestParam("id") Long sid) {
        assignmentSubmitService.editordelRecommend(sid);
    }

    @ApiOperation(value = "作业提交函数计算", notes = "获取总提交数，最高分，最低分")
    @RequestMapping(value = "getCountByAssignmentId", method = RequestMethod.POST)
    @RequiresPermissions("assignmentsubmit:get")
    public GetCountAssignmentSubmitDto getCountByAssignment(@RequestParam("assignmentid") Long assignmentid) {
        Assignment selected = activeAssignment(assignmentid);
        assignmentAccess.requireInstructor(selected.getCourseId());
        Wrapper<AssignmentSubmit> wrapper = new EntityWrapper<AssignmentSubmit>().eq("am.id", assignmentid);
        applyAudience(wrapper, selected);
        return assignmentSubmitMapper.getAssignmentId(assignmentid, selected.getCourseId(), wrapper);
    }

    private void applyAudience(Wrapper<AssignmentSubmit> wrapper, Assignment assignment) {
        if (Integer.valueOf(1).equals(assignment.getTeamCategory()) && assignment.getProfessionId() != null && assignment.getProfessionId() > 0) {
            wrapper.eq("bs.profession_id", assignment.getProfessionId());
        } else if (Integer.valueOf(2).equals(assignment.getTeamCategory()) && assignment.getGroupId() != null && assignment.getGroupId() > 0) {
            wrapper.eq("cj.course_group_id", assignment.getGroupId());
        } else {
            throw new FriendException("找不到该作业的接收专业或小组");
        }
    }

    /**
     * 作业提交单个查询
     * @author 码迹项目组
     * @param assignmenSubmitId
     * @return
     */
    @ApiOperation(value = "作业提交单个查询", notes = "通过ID获取整条数据")
    @RequestMapping(value = "getAssignmentSubmitById", method = RequestMethod.GET)
    @RequiresPermissions(value={"assignmentsubmit:get","assignmentsubmit:add"}, logical=Logical.OR)
    public AssignmentSubmitDto getAssignmentSubmitById(@RequestParam("id") Long assignmenSubmitId) {
        AssignmentSubmit submission = existingSubmission(assignmenSubmitId);
        Assignment assignment = activeAssignment(submission.getAssignmentId());
        if (ShiroKit.getRoles().roleNames.contains("student") && !assignmentAccess.isSchoolStaff()) {
            Student student = assignmentAccess.requireRecipient(assignment);
            if (!student.getId().equals(submission.getStudentId())) throw new FriendException("只能查看自己的作业");
        } else {
            assignmentAccess.requireInstructor(assignment.getCourseId());
        }
        return assignmentSubmitService.getEntityWithCode(assignmenSubmitId);
    }

    /**
     * @return list
     * @description 获取所有为评分的作业列表
     * @author 码迹项目组
     * @date 2025/4/8 14:11
     */
    @ApiOperation(value = "取为评分作业列表")
    @GetMapping(value = "getNoScoreList")
    @RequiresPermissions("assignmentsubmit:list")
    public List<ListAssignmentSubmitDto> getNoScoreList() {
        return assignmentSubmitMapper.pendingForInstructor(assignmentAccess.isSchoolStaff() ? null : ShiroKit.getUserId());
    }

    /**
     * @param assignmentId
     * @return
     * @description 根据作业id获取代码详情
     * @author 码迹项目组
     * @date 2025/5/13 9:57
     */
    @ApiOperation(value = "根据作业id获取代码详情")
    @GetMapping(value = "getCodeByAssignmentId")
    @RequiresPermissions("assignmentsubmit:add")
    public TrainingDto getCodeByAssignmentId(@RequestParam("assignmentId") Long assignmentId) {
        Long trainingId = ownSubmission(assignmentId).getTrainingId();
        return trainingConverter.entityToDto(trainingService.getTrainingAndCodeById(trainingId));
    }

    /**
     * @param submitWithCode
     * @return
     * @description 提交作业
     * @author 码迹项目组
     * @date 2025/4/29 16:17
     */
    @ApiOperation(value = "提交作业")
    @PostMapping(value = "submitAssignment")
    @Transactional(rollbackFor = Exception.class)
    @RequiresPermissions("assignmentsubmit:add")
    public void add(@RequestBody SubmissionRequest submitWithCode) {
        // Serialize submissions for this student; retries must not credit the assignment twice.
        Student lock = studentService.selectOne(new EntityWrapper<Student>()
                .eq("user_id", ShiroKit.getUserId()).eq("is_deleted", 0).last("FOR UPDATE"));
        if (lock == null) throw new FriendException("当前账号不是学生");
        Assignment assignment = activeAssignment(submitWithCode.getAssignmentId());
        Student student = assignmentAccess.requireRecipient(assignment);
        AssignmentSubmit submit = assignmentSubmitService.selectOne(new EntityWrapper<AssignmentSubmit>()
                .eq("assignment_id",submitWithCode.getAssignmentId()).eq("student_id",student.getId()));
        if(submit == null){
        AssignmentSubmit assignmentSubmit = new AssignmentSubmit();
        Code code = submitWithCode.getCode();
        Long codeId = codeService.insert(codeConverter.entityToDto(code));
        Training training = new Training();
        if (codeId > 0) {
            // 代码保存之后保存到练习表
            training.setTitle(assignment.getTitle());
            training.setSummary(null);
            training.setType(null);
            training.setTrainingPathId(null);
            training.setPrivateOrNot(true);
            training.setCanEdit(false);
            training.setStudentId(student.getId());
            training.setCodeId(codeId);
            trainingService.insert(training);
            // 保存到作业提交列表
            assignmentSubmit.setAssignmentId(submitWithCode.getAssignmentId());
            assignmentSubmit.setStudentId(student.getId());
            assignmentSubmit.setTrainingId(training.getId());
            assignmentSubmit.setRecordData(submitWithCode.getRecordData());
            assignmentSubmitService.insert(assignmentSubmit);
            // 该作业提交人数和未评分人数加一
            assignmentService.addSubmitNumber(assignmentSubmit.getAssignmentId());
        } else {
            throw new FriendException("提交失败!");
        }
        }
        else {
            throw new FriendException("作业已经提交！");
        }
    }

    /**
     * @param submitWithCode
     * @return
     * @description 重新提交作业
     * @author 码迹项目组
     * @date 2025/4/29 16:17
     */
    @ApiOperation(value = "重新提交作业")
    @PostMapping(value = "resetSubmitAssignment")
    @RequiresPermissions("assignmentsubmit:add")
    @Transactional(rollbackFor = Exception.class)
    public void update(@RequestBody SubmissionRequest submitWithCode) {
        AssignmentSubmit own = ownSubmission(submitWithCode.getAssignmentId());
        AssignmentSubmit assignmentSubmit = assignmentSubmitService.selectOne(new EntityWrapper<AssignmentSubmit>()
                .eq("id", own.getId()).eq("is_deleted", 0).last("FOR UPDATE"));
        if (assignmentSubmit == null || Boolean.TRUE.equals(assignmentSubmit.getWhetherScore())) {
            throw new FriendException("已评分的作业不可重新提交");
        }
        assignmentSubmit.setRecordData(submitWithCode.getRecordData());
        assignmentSubmitService.updateById(assignmentSubmit);
        Training training = trainingService.selectById(assignmentSubmit.getTrainingId());
        CodeDto codeDto = codeService.get(training.getCodeId());
        Code code = submitWithCode.getCode();
        code.setId(codeDto.getId());
        codeDto = codeConverter.entityToDto(code);
        if (codeService.update(codeDto) == 0) {
            throw new FriendException("重新提交失败！");
        }
    }

    @ApiOperation(value = "作业查重")
    @PostMapping(value = "CheckSimilarity")
    public String CheckSimilarity(@RequestBody List<Long> ids){
//        codeid=1137920854300602370L;

        assignmentSubmitService.gettest1(ids,TenantIdUtil.getTenantId());


        System.out.println(("============>"+Thread.currentThread().getName()));

        return "正在查重......";
    }



    /**
      * @description 根据提交作业id获取代码信息
      * @author 码迹项目组
      * @date 2025/6/24 10:16
      * @param id
      * @return
     */
    @ApiOperation(value = "根据提交作业id获取代码信息")
    @GetMapping(value = "getCodeByAssignmentSubmitId")
    public CodeDouble getCodeByAssignmentSubmitId(@RequestParam("id1") Long id1, @RequestParam("id2")Long id2){
//        AssignmentSubmit assignmentSubmit = assignmentSubmitService.selectById(id);
//        Training training = trainingService.selectById(assignmentSubmit.getTrainingId());
//        Code code = codeService.selectById(training.getCodeId());
        CodeDouble codeDouble = new CodeDouble();
        Code code1 = codeService.selectByAssignmentSubmitId(id1);
        Code code2 = codeService.selectByAssignmentSubmitId(id2);
        codeDouble.setCodeDto1(codeConverter.entityToDto(code1));
        codeDouble.setCodeDto2(codeConverter.entityToDto(code2));
         return codeDouble;
    }

    /**
      * @description 根据提交作业id获取作业和学生信息
      * @author 码迹项目组
      * @date 2025/7/4 15:42
      * @param id
      * @return
     */
    @ApiOperation(value = "根据提交作业id获取作业和学生信息")
    @GetMapping(value = "getStudentAndAssignmentById")
    public AssignmentSubmitDto getStudentAndAssignmentById(@RequestParam("id")Long id){
        AssignmentSubmit assignmentSubmit = assignmentSubmitService.getStudentAndAssignmentById(id);
        return assignmentSubmitConverter.entityToDto(assignmentSubmit);
    }
}
