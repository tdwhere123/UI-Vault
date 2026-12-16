
import C from './Galaxy.jsx';
import {createRoot} from 'react-dom/client';
const props={mouseRepulsion:true};
createRoot(document.getElementById('root')).render(<C {...props}/>);
