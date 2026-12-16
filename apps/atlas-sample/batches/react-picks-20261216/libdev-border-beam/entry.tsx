import {BorderBeam} from './src/index';
function Demo(){return <div style={{minHeight:'100vh',display:'grid',placeItems:'center',background:'#0b0b0c',fontFamily:'system-ui',color:'#eee'}}><BorderBeam><div style={{padding:32,borderRadius:16,background:'#1d1d1d'}}>Your content here</div></BorderBeam></div>}
export {Demo};
import {createRoot} from 'react-dom/client';
createRoot(document.getElementById('root')).render(<Demo/>);
