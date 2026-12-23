"""Refresh the disclosed source inventory from sibling checkouts."""
from pathlib import Path
import json,re
here=Path(__file__).resolve().parent
ios=here.parent/'GomokuIOS'
android=here.parent/'GomokuAndroid'
rows=[]
v=dict(re.findall(r'^(\w+) = "(.*?)"',(android/"gradle/libs.versions.toml").read_text(),re.M))
lib=(android/'app/build.gradle.kts').read_text()
for name,ver,owner,repo,kind in [
('AndroidX Core KTX','coreKtx','Google','core','ui'),('AndroidX AppCompat','appcompat','Google','appcompat','ui'),
('Lifecycle Runtime KTX','lifecycle','Google','lifecycle','ui'),('Lifecycle ViewModel KTX','lifecycle','Google','lifecycle','ui'),
('ViewPager2','1.1.0','Google','viewpager2','ui'),('Room Runtime','room','Google','room','db'),('Room KTX','room','Google','room','db'),
('Material Components','1.12.0','material-components','material-components-android','ui'),('SmartRefreshLayout Kernel','2.1.1','scwang90','SmartRefreshLayout','ui'),
('OkHttp','okhttp','square','okhttp','net'),('Glide','glide','bumptech','glide','image'),('Lottie','lottie','airbnb','lottie-android','ui'),
('Kotlinx Serialization JSON','serialization','Kotlin','kotlinx.serialization','json'),('Kotlinx Coroutines Android','coroutines','Kotlin','kotlinx.coroutines','task')]:
 url='https://developer.android.com/jetpack/androidx/releases/'+repo if owner=='Google' else 'https://github.com/'+owner+'/'+repo
 assert ver in v or ':'+ver+'"' in lib
 rows.append(['Android',name,v.get(ver,ver),owner,url,kind])
pods=dict(re.findall(r"pod '([^/']+)(?:/[^']+)?', :git => 'https://github.com/(.+?)\.git'",(ios/'Podfile').read_text()))
pods.update(MarqueeLabel='cbpowell/MarqueeLabel',SDCycleScrollView='gsdios/SDCycleScrollView')
versions=dict(re.findall(r'^  - ([^ /]+)(?:/\S+)? \(([0-9.]+)\)',(ios/'Podfile.lock').read_text(),re.M))
assert pods.keys()==versions.keys(),pods.keys()^versions.keys()
for name,ver in sorted(versions.items()):
 repo=pods[name]
 kind={'Alamofire':'net','Moya':'net','GRDB.swift':'db','DeviceKit':'device','Localize-Swift':'lang','JLRoutes':'route','PermissionsKit':'camera','SDWebImage':'image','SwiftyJSON':'json','UICKeyChainStore':'key','JKSwiftExtension':'task'}.get(name,'keyboard' if name.startswith('IQ') else 'ui')
 rows.append(['iOS',name,ver,repo.split('/')[0],'https://github.com/'+repo,kind])
(here/'catalog.json').write_text(json.dumps(rows,indent=2)+'\n')
print(len(rows))
