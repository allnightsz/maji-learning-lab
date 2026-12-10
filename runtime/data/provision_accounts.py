#!/usr/bin/env python3
"""Provision initial local identities in a fresh Maji database."""
from datetime import date
import hashlib
from pathlib import Path
import re
import secrets

DATA = Path(__file__).resolve().parent
ROOT = DATA.parent
ACCOUNTS = [
    (1, "admin", "系统管理员", 4),
    (2, "teacher", "课程教师", 2),
    (3, "student", "课程学生", 1),
]
BASE_ROLES = {
    "admin": "系统管理员", "schoolManager": "学校管理员",
    "teacher": "教师", "student": "学生",
}
ROLE_IDS = {"admin": 11, "schoolManager": 12, "teacher": 13, "student": 14}
COMMON = set("""
course:publicPage course:get course:page exercise:get exercise:list
exercisejoinreport:get exercisejoinreport:getbyjoinid exercisejoinreport:publicpage exercisejoinreport:list
exerciseJoin:get exercisejoinrecord:statistic assignment:get assignmentResource:page
communityPlate:list communityPlate:get recommendWork:page
directory:add directory:get directory:edit directory:del directory:list
fileResource:add fileResource:get fileResource:import fileResource:export
training:get training:page label:list
""".split())
STUDENT = COMMON | set("""
course:studentPage exercise:start exerciseJoin:stopExercise exerciseJoin:getCurrentPage
exercisejoinrecord:add exercisejoinreport:add exercisejoinreport:edit exercisejoinreport:page
assignmentsubmit:add signRecord:add signRecord:get signRecord:page
trainingPath:getFolderList trainingPath:addFolder trainingPath:del trainingPath:editFolderName
trainingPath:moveFolder trainingPath:getTrainingPathTreeSet
""".split())
TEACHER = COMMON | set("""
course:teacherPage teacherManager teacher:statistics course:add course:edit course:del course:import course:validate course:list
exercise:page exercise:add exercise:edit exercise:del exercise:sort
exerciseJoin:page exerciseJoin:pageByExerciseId exercisejoinreport:page
assignment:page assignment:add assignment:edit assignment:del assignment:delete assignment:validate assignmentResource:add
assignmentsubmit:page assignmentsubmit:get assignmentsubmit:edit assignmentsubmit:list
recommendWork:add recommendWork:del grade:list grade:get profession:list
""".split())
ROOT_LABELS = {
    "admin":"管理员菜单", "*":"系统管理员的全部操作", "systemManager":"系统配置", "schoolManager":"学校事务",
    "teacherManager":"教师作业", "assignment":"课程作业", "assignmentResource":"作业资料",
    "assignmentsubmit":"作业提交", "recommendWork":"推荐作品", "grade":"班级", "label":"标签",
    "profession":"专业", "student":"学生", "studenthonor":"学生荣誉", "teacher":"教师",
    "communityPlate":"社区版块", "IntegralScore":"积分", "signRecord":"签到", "course":"课程",
    "exercise":"实验", "exerciseJoin":"实验参与", "exercisejoinrecord":"学习记录", "exercisejoinreport":"实验报告",
    "directory":"目录", "fileResource":"文件资源", "training":"训练作品", "trainingPath":"作品目录",
}
ACTIONS = {
    "get":"查看","getbyjoinid":"查看参与报告","publicpage":"公开列表","page":"分页","list":"列表","del":"删除",
    "delete":"删除记录","add":"新增","edit":"修改","validate":"校验","import":"导入","export":"导出",
    "sort":"排序","start":"开始","stopExercise":"提交实验","getCurrentPage":"查看自己的记录",
    "pageByExerciseId":"查看实验参与情况","statistics":"统计","statistic":"统计","teacherPage":"教师课堂",
    "schoolPage":"课程管理","publicPage":"公开课程","studentPage":"学生课程","getFolderList":"文件夹列表",
    "addFolder":"新建文件夹","editFolderName":"重命名文件夹","moveFolder":"移动文件夹",
    "getTrainingPathTreeSet":"获取作品目录树",
}


def password_fields(password):
    # Same ShiroKit salt and 1024 MD5 iterations used by the existing Java login.
    salt = secrets.token_hex(16)
    digest = hashlib.md5(hashlib.md5(salt.encode()).digest() + password.encode()).digest()
    for _ in range(1023):
        digest = hashlib.md5(digest).digest()
    return {"securityStamp": salt, "password": digest.hex()}


def insert(table, **row):
    def literal(value):
        if isinstance(value, int):
            return str(value)
        if value is None:
            return "NULL"
        return "CONVERT(0x" + value.encode("utf-8").hex() + " USING utf8mb4)" if value else "''"
    return "INSERT INTO `%s` (%s) VALUES (%s);" % (
        table, ",".join("`"+k+"`" for k in row), ",".join(map(literal, row.values())))


def permissions():
    found = set(ROOT_LABELS) | STUDENT | TEACHER
    for src in ROOT.parent.glob('*/src/main/java/**/*Controller.java'):
        found.update(re.findall(r'@RequiresPermissions\("([\w:*-]+)"\)', src.read_text(encoding='utf-8-sig')))
    return sorted(found)


def seed_statements(passwords):
    statements = ["START TRANSACTION;",
        insert("sys_tenant", id=123, name="maji", displayName="浙江工商大学", domain="127.0.0.1", active=1),
        insert("sys_org", id=1, tenantId=123, code="ZJSU", displayName="浙江工商大学", oType=1, deep=1, indexNum=1, isDeleted=0)]
    for index, (code, name) in enumerate([
        ("MJ-CS", "计算机科学与技术"), ("MJ-CT", "计算机技术"), ("MJ-AI", "人工智能")
    ], start=1):
        statements.append(insert("t_base_profession", id=index, tenant_id="123",
                                 code=code, name=name, sort=index, is_deleted=0))
    for role, label in BASE_ROLES.items():
        statements.append(insert("sys_role", id=ROLE_IDS[role], tenantId=123, name=role, displayName=label, isStatis=1,
                                 isDefault=0, isDeleted=0, multiTenancySides=1, disableTenantFilter=0))
    for uid, uname, label, utype in ACCOUNTS:
        statements.append(insert("sys_user", id=uid, tenantid=123, userType=utype, name=label, surname=label, userName=uname,
                                 phoneNumber="", emailAddress="", isDelete=0, active=1, lockoutEnabled=0, **password_fields(passwords[uname])))
        statements.append(insert("sys_userRole", userId=uid, roleId=ROLE_IDS[uname], tenantId=123))
        statements.append(insert("sys_userOrg", tenantId=123, userId=uid, orgId=1, indexNum=uid, isMain=1))
    statements.extend([
        insert("t_base_teacher", id=2, tenant_id="123", code="teacher", name="课程教师", user_id=2, type=0, is_deleted=0),
        insert("t_base_student", id=3, tenant_id="123", code="student", name="课程学生", user_id=3, grade_id=None, profession_id=1,
               continuous_day=0, max_day=0, integral_score=0, is_deleted=0)])
    categories = (("网页开发", "HTML/CSS/JavaScript"), ("Python 编程", "Python"), ("编程基础", "general"))
    year = date.today().year
    dictionaries = (
        ("课程类型", "course_category", categories),
        ("实验类型", "exercise_category", categories),
        ("学习路径类型", "path_category", categories),
        ("年级", "grade_year", [(f"{i}级", str(i)) for i in range(year - 3, year + 2)]),
    )
    for dictionary_id, (label, key, items) in enumerate(dictionaries, 1):
        statements.append(insert("sys_dictionary", id=dictionary_id, name=label, code=key, description=label))
        for order, (item_name, item_value) in enumerate(items, 1):
            statements.append(insert("sys_dictionary_item", dictionary_id=dictionary_id, name=item_name, code=item_value, sort=order))
    for permission in permissions():
        resource, _, action = permission.partition(":")
        display = ROOT_LABELS.get(resource,resource)
        if action:
            display += " · " + ACTIONS.get(action,action)
        statements.append(insert("sys_permission", name=permission, displayName=display, isGrantedByDefault=0, isDeleted=0))
        for role in BASE_ROLES:
            school_access = role == "schoolManager" and resource in {
                "schoolManager","profession","grade","student","studenthonor","teacher","label","course","exercise","signRecord"}
            if role == "admin" or school_access or (role == "teacher" and permission in TEACHER) or (role == "student" and permission in STUDENT):
                statements.append(insert("sys_permissionrelation", roleId=ROLE_IDS[role], name=permission, tenant_id=123,
                                         isGranted=1, isPerventSub=0, data_type=0))
    statements.append("COMMIT;")
    return statements
