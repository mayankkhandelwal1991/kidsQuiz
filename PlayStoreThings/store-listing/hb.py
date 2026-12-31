import subprocess,json,time,urllib.request,websocket,shutil,tempfile,sys,os,base64
SP=os.path.dirname(os.path.abspath(__file__))
# The live Firebase can't be reached at all: Network.setBlockedURLs does not stop its WebSocket, so pictures used to add visitors to it
NOFB='--host-resolver-rules=MAP *.firebasedatabase.app ~NOTFOUND, MAP *.firebaseio.com ~NOTFOUND'
class B:
  def __init__(s):
    s.prof=tempfile.mkdtemp(prefix='chrome-prof-',dir=SP)
    s.p=subprocess.Popen(['google-chrome','--headless=new','--remote-debugging-port=9333','--user-data-dir='+s.prof,'--disk-cache-size=1','--no-first-run','--hide-scrollbars','--ignore-gpu-blocklist','--use-angle=gl-egl',NOFB,'--window-size=412,915','--autoplay-policy=no-user-gesture-required'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    try: s._init()
    except Exception: s.close(); raise
  def _init(s):
    for _ in range(50):
      try: t=json.load(urllib.request.urlopen('http://127.0.0.1:9333/json'));break
      except Exception: time.sleep(.2)
    pg=[x for x in t if x['type']=='page'][0]
    s.ws=websocket.create_connection(pg['webSocketDebuggerUrl'],timeout=30,suppress_origin=True);s.i=0;s.ev=[]
    bv=json.load(urllib.request.urlopen('http://127.0.0.1:9333/json/version'))['webSocketDebuggerUrl'];s.bws=websocket.create_connection(bv,suppress_origin=True)
    for m in['Runtime.enable','Log.enable','Page.enable']: s.c(m)
  def c(s,m,**p):
    s.i+=1;s.ws.send(json.dumps({'id':s.i,'method':m,'params':p}))
    while True:
      r=json.loads(s.ws.recv())
      if r.get('id')==s.i: return r.get('result',r)
      s.ev.append(r)
  def drain(s,sec):
    s.ws.settimeout(.3);end=time.time()+sec
    while time.time()<end:
      try: s.ev.append(json.loads(s.ws.recv()))
      except Exception: pass
    s.ws.settimeout(30)
  def errs(s):
    out=[]
    for e in s.ev:
      m=e.get('method')
      if m=='Runtime.exceptionThrown': d=e['params']['exceptionDetails'];out.append('EXC '+(d.get('exception',{}).get('description') or d.get('text'))[:300])
      elif m=='Runtime.consoleAPICalled' and e['params']['type']=='error': out.append('CON '+' '.join(str(a.get('value',a.get('description','')))[:200] for a in e['params']['args']))
      elif m=='Log.entryAdded' and e['params']['entry']['level']=='error': out.append('LOG '+e['params']['entry']['text'][:200]+' '+e['params']['entry'].get('url','')[-80:])
    s.ev=[];return out
  def ev_js(s,x): return s.c('Runtime.evaluate',expression=x,returnByValue=True,awaitPromise=True).get('result',{}).get('value')
  def shot(s,f): open(f,'wb').write(base64.b64decode(s.c('Page.captureScreenshot')['data']))
  def close(s):
    try:
      if not hasattr(s,'bws'):
        u=json.load(urllib.request.urlopen('http://127.0.0.1:9333/json/version'))['webSocketDebuggerUrl'];s.bws=websocket.create_connection(u,suppress_origin=True)
      s.bws.send(json.dumps({'id':1,'method':'Browser.close'}));s.p.wait(15)
    except Exception: s.p.terminate();s.p.wait(10)
    shutil.rmtree(s.prof,ignore_errors=True)
