
import C from './ElectricBorder.jsx';
import {createRoot} from 'react-dom/client';
const props={children:<div style={{width:320,height:200,padding:28,boxSizing:'border-box',color:'#fff',fontFamily:'system-ui'}}><h3 style={{margin:0}}>Electric Border</h3><p style={{opacity:.7}}>SVG 噪声扰动的发光描边</p></div>};
createRoot(document.getElementById('root')).render(<C {...props}/>);
