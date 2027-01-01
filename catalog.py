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
# The default Android release uses gradle.lockfile. Its optional ad variant
# has a separate dependency lock. Never hide new unconditional dependencies.
lib=re.sub(r'(?m)^    if \(admobEnabled\) \{\n(?:        implementation\("com\.google\.android\.(?:gms:play-services-ads|ump:user-messaging-platform):[0-9.]+"\)\n)+    \}$','',lib)
aliases = {key.replace('-', '.'): module for key, module in re.findall(
 r'^(\S+) = \{ module = "([^"]+)"', (android/'gradle/libs.versions.toml').read_text(), re.M)}
direct = {aliases[x[5:]] if x.startswith('libs.') else x.strip('"').rsplit(':',1)[0]
          for x in re.findall(r'^\s*implementation\(([^)]+)\)', lib, re.M)}
locked = {}
for line in (android/'app/gradle.lockfile').read_text().splitlines():
 coordinate, _, scopes = line.partition('=')
 if 'releaseRuntimeClasspath' in scopes.split(','):
  module, version = coordinate.rsplit(':', 1)
  locked[module] = version
modules = ['androidx.core:core-ktx','androidx.appcompat:appcompat',
 'androidx.lifecycle:lifecycle-runtime-ktx','androidx.lifecycle:lifecycle-viewmodel-ktx',
 'androidx.viewpager2:viewpager2','androidx.room:room-runtime','androidx.room:room-ktx',
 'com.google.android.material:material','io.github.scwang90:refresh-layout-kernel',
 'com.squareup.okhttp3:okhttp','com.github.bumptech.glide:glide','com.airbnb.android:lottie',
 'org.jetbrains.kotlinx:kotlinx-serialization-json','org.jetbrains.kotlinx:kotlinx-coroutines-android']
assert direct == set(modules), direct ^ set(modules)
assert len(rows) == len(modules)
for module, row in zip(modules, rows):
 assert locked[module] == row[2], (module, locked[module], row[2])
pods=dict(re.findall(r"pod '([^/']+)(?:/[^']+)?', :git => 'https://github.com/(.+?)\.git'",(ios/'Podfile').read_text()))
pods.update(MarqueeLabel='cbpowell/MarqueeLabel',SDCycleScrollView='gsdios/SDCycleScrollView')
versions=dict(re.findall(r'^  - ([^ /]+)(?:/\S+)? \(([0-9.]+)\)',(ios/'Podfile.lock').read_text(),re.M))
google={
 'Google-Mobile-Ads-SDK':('https://developers.google.com/admob/ios/privacy/data-disclosure','admob'),
 'GoogleUserMessagingPlatform':('https://developers.google.com/admob/ios/privacy','ump'),
}
assert pods.keys()|google.keys()==versions.keys(),(pods.keys()|google.keys())^versions.keys()
for name,ver in sorted(versions.items()):
 if name in google:
  url,kind=google[name]
  rows.append(['iOS',name,ver,'Google',url,kind])
  continue
 repo=pods[name]
 kind={'Alamofire':'net','Moya':'net','GRDB.swift':'db','DeviceKit':'device','Localize-Swift':'lang','JLRoutes':'route','SDWebImage':'image','SwiftyJSON':'json','UICKeyChainStore':'key','JKSwiftExtension':'task'}.get(name,'keyboard' if name.startswith('IQ') else 'ui')
 rows.append(['iOS',name,ver,repo.split('/')[0],'https://github.com/'+repo,kind])
(here/'catalog.json').write_text(json.dumps(rows,indent=2)+'\n')
print(len(rows))
