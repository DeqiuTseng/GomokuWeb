// Run explicitly when the original WebPs change. Never re-encode the video files.
const fs = require('node:fs')
const path = require('node:path')
const {execFileSync} = require('node:child_process')

const files = ['01','02','03','04'].map(id => 'assets/'+id+'.webp')
for(const lang of ['zh-Hans','zh-Hant','en']){
  for(const mode of ['local','ai','match','friend','puzzle']){
    files.push('assets/modes/'+lang+'/'+mode+'.webp')
  }
}
for(const file of files){
  const input = path.join(__dirname,file)
  const output = input.replace(/\.webp$/,'.avif')
  const temp = output+'.'+process.pid+'.avif'
  try{
    execFileSync('ffmpeg',['-nostdin','-v','error','-i',input,'-c:v','libaom-av1',
      '-cpu-used','5','-crf','18','-still-picture','1','-frames:v','1',temp])
    if(fs.statSync(temp).size>=fs.statSync(input).size)throw Error('No savings: '+file)
    fs.renameSync(temp,output)
  }finally{
    fs.rmSync(temp,{force:true})
  }
}
