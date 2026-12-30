const fs = require('node:fs')
const {execFileSync} = require('node:child_process')

// The four masters have 241 frames with uneven timestamps. Omit the opening
// exposure change and the partial final frame. Blend frames 204–239 into
// 12–47, then keep six unblended frames before wrapping from 53 to 54.
const filter = [
  'split[head][body]',
  '[head]trim=start_frame=12:end_frame=54,settb=1/24,setpts=N,fps=24[intro]',
  '[body]trim=start_frame=54:end_frame=240,settb=1/24,setpts=N,fps=24[main]',
  '[main][intro]xfade=transition=custom:expr=A*P+B*(1-P)+0.5:duration=1.5:offset=6.25,format=yuv420p[out]'
].join(';')

// The boat drifts left over eight seconds. Compensate only around the boat
// and its reflection, tapering the offset to zero before the shoreline.
function alignBoat(source) {
  const mobile = source.includes('月夜-手机')
  if (!mobile && !source.includes('月夜-电脑')) return '[0:v]'
  const [x,y,drift] = mobile ? [180,860,52] : [844,420,13]
  const horizontal = 'clip(min(X,W-1-X)/64,0,1)'
  const vertical = 'clip(min(Y/24,(H-1-Y)/100),0,1)'
  const sample = `X-(N-126)*${drift}/192*${horizontal}*${vertical}`
  const shift = ['lum','cb','cr'].map(p=>`${p}='${p}(${sample},Y)'`).join(':')
  return `[0:v]format=yuv444p,split[scene][water];` +
    `[water]crop=400:268:${x}:${y},geq=${shift}[boat];` +
    `[scene][boat]overlay=${x}:${y}:format=yuv444,`
}

function renderLoop(source, target) {
  const temp = target + '.' + process.pid + '.mp4'
  try {
    execFileSync('ffmpeg', [
      '-nostdin','-loglevel','error','-y','-i',source,'-filter_complex',alignBoat(source)+filter,
      '-map','[out]','-an','-r','24','-c:v','libx264','-crf','23','-movflags','+faststart',temp
    ])
    const frames = execFileSync('ffprobe', [
      '-v','error','-select_streams','v:0','-show_entries','stream=nb_frames','-of','csv=p=0',temp
    ])
    if (Number(frames) !== 192) throw new Error('Unexpected loop length: ' + source)
    fs.renameSync(temp, target)
  } finally {
    fs.rmSync(temp, {force:true})
  }
}

module.exports = renderLoop
