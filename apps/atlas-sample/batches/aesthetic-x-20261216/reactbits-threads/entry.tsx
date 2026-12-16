
import C from './Threads.jsx';
import {createRoot} from 'react-dom/client';
const props={enableMouseInteraction:true};
createRoot(document.getElementById('root')).render(<C {...props}/>);
