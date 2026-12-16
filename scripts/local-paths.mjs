/** Machine-local path detection and neutral rewriting shared by export guard, tests and the one-off sanitize pass. */
// A path segment must follow, so code such as startsWith("/workspace/") is not flagged.
export const LOCAL_PATH_RE=/(?<![A-Za-z0-9_.\-])(?:\/workspace\/(?=[A-Za-z0-9])|\/home\/box(?=[\/\s"'])|\/cursor\/stores\/(?=[A-Za-z0-9]))|notion\.so\/|app\.notion\.com/;
const RULES=[
 [/(?<![A-Za-z0-9_.\-])\/workspace\/scratch\/[0-9a-f]+\/ui-vault-581\//g,''],
 [/(?<![A-Za-z0-9_.\-])\/workspace\/scratch\/[0-9a-f]+\//g,'local-scratch/'],
 [/(?<![A-Za-z0-9_.\-])\/workspace\/(?=[A-Za-z0-9])/g,'local-workspace/'],
 [/(?<![A-Za-z0-9_.\-])\/home\/box\/(?=[A-Za-z0-9])/g,'local-home/'],
 [/(?<![A-Za-z0-9_.\-])\/cursor\/stores\/(?=[A-Za-z0-9])/g,'local-store/'],
];
export function sanitizeLocalPaths(text){let out=String(text);for(const [re,rep] of RULES)out=out.replace(re,rep);return out}
export const hasLocalPath=text=>LOCAL_PATH_RE.test(String(text));
