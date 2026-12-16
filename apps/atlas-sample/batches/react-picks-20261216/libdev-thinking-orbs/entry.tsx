import {ThinkingOrb} from './src/index';
function Demo(){return <div style={{minHeight:'100vh',display:'grid',placeItems:'center',background:'#fafaf9'}}><ThinkingOrb/></div>}
export {Demo};
import {createRoot} from 'react-dom/client';
createRoot(document.getElementById('root')).render(<Demo/>);
