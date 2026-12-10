"""Prepare an isolated first installation from the provided teaching components."""
from pathlib import Path
import base64, json,os,secrets,shutil,sys,tempfile,zipfile
root=Path(__file__).resolve().parent
sys.path.insert(0,str(root/'data'))
from provision_accounts import seed_statements,insert,ACCOUNTS
def prepare(component):
 local=root/'.local'
 if local.exists():
  if (local/'ready').exists(): print('沿用已生成的配置。口令见 runtime/.local/账号.txt');return
  raise SystemExit('发现未完成的安装目录，请先检查 runtime/.local。')
 if not component.is_file():raise SystemExit('请传入课程附件“码迹-运行组件.zip”的文件路径。')
 os.umask(0o077)
 with tempfile.TemporaryDirectory(dir=root) as tmp:
  stage=Path(tmp)/'data';stage.mkdir()
  with zipfile.ZipFile(component) as z:
   for name in z.namelist():
    p=Path(name)
    if p.is_absolute() or '..' in p.parts or not p.parts or p.parts[0] not in {'frontend','build','classroom'}:raise SystemExit('组件包目录不符合要求。')
   for key in ['frontend/index.html','frontend/manager/index.html','build/classes/console/com/cube001/cubeboot/JcubebootConsoleApplication.class']:
    if key not in z.namelist():raise SystemExit('组件缺失：'+key)
   z.extractall(stage)
  shutil.copytree(root.parent/'docs',stage/'frontend/start',dirs_exist_ok=True)
  shutil.copy2(root/'return-link.js',stage/'frontend/start/return-link.js')
  env={x:secrets.token_urlsafe(24) for x in ('MAJI_DB_PASSWORD','MAJI_ROOT_PASSWORD','MAJI_REDIS_PASSWORD','DEFAULT_USER_PASSWORD')}
  env['MAJI_REMEMBER_KEY']=base64.b64encode(os.urandom(32)).decode()
  (stage/'service.env').write_text(''.join(k+'='+v+'\n' for k,v in env.items())+'DASHSCOPE_API_KEY=\nDASHSCOPE_MODEL=qwen-turbo\n')
  passwords={name:secrets.token_urlsafe(13) for _,name,_,_ in ACCOUNTS}
  sql=seed_statements(passwords)
  sql.extend(['START TRANSACTION;'])
  catalog=json.loads((root/'catalog.json').read_text())
  for table,rows in catalog.items():
   for row in rows:
    d=dict(row,tenant_id='123',creator_user_id='2')
    if table in ('t_base_course','t_exercise'):d.update(user_id=2,author='课程教师')
    if table=='t_base_course':d['code']=secrets.token_hex(4)
    sql.append(insert(table,**d))
  sql.append('COMMIT;')
  init=stage/'init';init.mkdir()
  for src,name in [('schema.sql','01-schema.sql'),('schema-extra.sql','02-extra.sql')]:shutil.copyfile(root/'data'/src,init/name)
  (init/'03-classroom.sql').write_text('\n'.join(sql))
  init.chmod(0o755)
  for file in init.iterdir():file.chmod(0o644)
  (stage/'账号.txt').write_text('首次安装生成的本地账号\n'+'\n'.join(n+'　'+p for n,p in passwords.items())+'\n')
  (stage/'ready').touch();stage.rename(local)
 print('独立配置已生成。口令见 runtime/.local/账号.txt。')
if __name__=='__main__':
 if len(sys.argv)!=2:raise SystemExit('python3 runtime/prepare.py /path/to/码迹-运行组件.zip')
 prepare(Path(sys.argv[1]).expanduser())
