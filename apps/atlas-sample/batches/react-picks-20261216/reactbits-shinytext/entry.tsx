
import C from './ShinyText.jsx';
import {createRoot} from 'react-dom/client';
const props={text:'React Bits · ShinyText'};
createRoot(document.getElementById('root')).render(<C {...props}/>);
