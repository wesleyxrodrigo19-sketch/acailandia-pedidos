import os,sys,subprocess,shutil
from pathlib import Path
source=Path(__file__).parent
target=Path(os.environ['LOCALAPPDATA'])/'Acailandia'/'BalancaLocal'
target.mkdir(parents=True,exist_ok=True)
for name in ['acailandia-local-agent.py','acailandia-local-server.py','migrar-config.py']:
 shutil.copy2(source/name,target/name)
subprocess.run([sys.executable,str(target/'migrar-config.py')],check=True)
import serial
pythonw=Path(sys.executable).with_name('pythonw.exe')
launcher=target/'iniciar.pyw'
launcher.write_text('import subprocess\nfrom pathlib import Path\np=Path(__file__).parent\n'+repr(str(pythonw))+'\n'+''.join('subprocess.Popen(['+repr(str(pythonw))+',str(p/'+repr(n)+')],cwd=p)\n' for n in ['acailandia-local-server.py','acailandia-local-agent.py']),encoding='utf-8')
startup=Path(os.environ['APPDATA'])/'Microsoft'/'Windows'/'Start Menu'/'Programs'/'Startup'/'Acailandia-Agente-Balanca.vbs'
command='"'+str(pythonw)+'" "'+str(launcher)+'"'
startup.write_text('CreateObject("WScript.Shell").Run "'+command.replace('"','""')+'", 0, False',encoding='ascii')
subprocess.Popen([str(pythonw),str(launcher)],cwd=target)
print('Instalado em',target)
print('Ponte local: http://127.0.0.1:8765/status')
print('Inicio automatico e oculto configurado. Atualize o caixa e permita acesso a rede local quando solicitado.')
