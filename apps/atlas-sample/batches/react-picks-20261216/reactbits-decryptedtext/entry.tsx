
import C from './DecryptedText.jsx';
import {createRoot} from 'react-dom/client';
const props={text:'Hover to decrypt this line',animateOn:'hover'};
createRoot(document.getElementById('root')).render(<C {...props}/>);
