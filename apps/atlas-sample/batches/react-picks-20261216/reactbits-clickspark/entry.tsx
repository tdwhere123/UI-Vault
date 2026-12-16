
import C from './ClickSpark.jsx';
import {createRoot} from 'react-dom/client';
const props={children:<div style={{height:'100vh',display:'grid',placeItems:'center',fontFamily:'system-ui'}}>点击任意位置</div>};
createRoot(document.getElementById('root')).render(<C {...props}/>);
