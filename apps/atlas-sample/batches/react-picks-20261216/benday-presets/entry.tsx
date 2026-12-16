import {Benday} from '../../registry/ui/benday';
import {PRESET_NAMES} from '../../registry/ui/benday/presets';
import mark from './public/benday-mark.svg';
import {useState} from 'react';
function Demo(){const [state,setState]=useState('thinking');return <div style={{fontFamily:'system-ui',padding:24}}><div style={{marginBottom:16,display:'flex',gap:8}}>{['idle','thinking','done'].map(s=><button key={s} onClick={()=>setState(s)} aria-pressed={state===s}>{s}</button>)}</div><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(110px,1fr))',gap:16}}>{PRESET_NAMES.map(p=><figure key={p} style={{margin:0,textAlign:'center'}}><Benday src={mark} preset={p} state={state} size={64}/><figcaption style={{fontSize:12,opacity:.7}}>{p}</figcaption></figure>)}</div></div>}
export {Demo};
import {createRoot} from 'react-dom/client';
createRoot(document.getElementById('root')).render(<Demo/>);
