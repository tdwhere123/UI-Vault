
import C from './SpotlightCard.jsx';
import {createRoot} from 'react-dom/client';
const props={children:<div style={{padding:32,color:'#fff',fontFamily:'system-ui'}}>Spotlight card</div>};
createRoot(document.getElementById('root')).render(<C {...props}/>);
