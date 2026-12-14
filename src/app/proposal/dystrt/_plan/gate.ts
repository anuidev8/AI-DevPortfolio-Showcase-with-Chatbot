/** The access form shown before the plan pages. */
export const gate = (page: string, error: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>DY//STRT launch plan</title>
<style>
@font-face{font-family:"Barlow Condensed";font-weight:900;src:url(/proposal/dystrt/plan/fonts/BarlowCondensed-900.woff2) format("woff2")}
@font-face{font-family:"DM Sans";font-weight:100 1000;src:url(/proposal/dystrt/plan/fonts/DMSans.woff2) format("woff2")}
*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;align-items:center;background:#101010;color:#e9e6e1;font:400 1rem/1.55 "DM Sans",Arial,sans-serif}
main{width:min(100% - 2.4rem,420px);margin:auto;padding:3rem 0}
.logo{font:900 1.6rem/1 "Barlow Condensed",Impact,sans-serif}.logo b{color:#d42125}
h1{font:900 clamp(3rem,12vw,4.4rem)/.95 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase;letter-spacing:-.02em;margin:2.4rem 0 .8rem}
p{margin:0;color:#aaa7a2}label{display:block;margin-top:2rem;font-weight:500}
input{display:block;width:100%;margin-top:.5rem;padding:.8rem .9rem;background:#1c1b1a;border:1px solid #77736d;color:inherit;font:inherit;font-size:1.1rem}
.err{color:#ff8b86;margin-top:.7rem}.err:empty{display:none}
button{margin-top:1.2rem;width:100%;padding:.9rem;border:0;background:#d42125;color:#fff;font:700 1rem "DM Sans",Arial,sans-serif;cursor:pointer}button:hover{background:#b8191d}
:focus-visible{outline:2px solid #e9e6e1;outline-offset:3px}
</style></head><body><main>
<div class="logo">DY<b>//</b>STRT</div><h1>Launch plan</h1><p>Enter the code Ángel sent you.</p>
<form method="post" action="/proposal/dystrt/access" data-interaction="enter code → open the plan, or an error under the field"><input type="hidden" name="next" value="${page}">
<label>Access code<input name="code" type="password" autocomplete="current-password" required autofocus aria-describedby="err"></label><p class="err" id="err" role="alert">${error}</p>
<button>Open the plan</button></form></main></body></html>
`;
