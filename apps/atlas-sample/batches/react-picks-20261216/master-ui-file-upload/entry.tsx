import '@master/css';
import '@master/ui';
import {MasterCSSRuntime} from '@master/css-runtime';
import {defaultProgram} from '@master/css-runtime/default-program';
import {mount} from './main.js';
MasterCSSRuntime.start({program:defaultProgram});
mount(document.querySelector('[data-example]'));

