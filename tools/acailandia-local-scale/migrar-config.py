import ast,json
from pathlib import Path
p=Path(r"C:\Acailandia\Balanca\acailandia-scale-config.py")
c={}
for n in ast.parse(p.read_text(encoding="utf-8-sig")).body:
 if isinstance(n,ast.Assign) and isinstance(n.targets[0],ast.Name):
  try:c[n.targets[0].id]=ast.literal_eval(n.value)
  except:pass
if not c.get("TOKEN"):raise SystemExit("Chave da Acailandia nao encontrada. Instalacao cancelada.")
Path(__file__).with_name("config.json").write_text(json.dumps({"port":c.get("PORTA","COM10"),"baud":c.get("VELOCIDADE",4800),"scale_key":c["TOKEN"]}),encoding="utf-8")
