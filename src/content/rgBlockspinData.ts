/**
 * 块自旋粗粒化演示数据：64² 起始自旋场经 3 次 2×2 多数投票粗粒化。
 * 每层为 1 bit / 格点的 base64 位图（行优先，1 = 自旋向上）。
 * 由 scripts 侧用 numpy 生成，总量约 1.8 KB，替代原 66 KB 的 PNG。
 */

export type RgBlockSpinLevel = { size: number; bits: string }

export const RG_BLOCK_SPIN: { critical: RgBlockSpinLevel[]; off: RgBlockSpinLevel[] } = {
  critical: [
    { size: 64, bits: '///AAAAAAP///8AAAAAA////4BQAAAH////g0AAAAf////CAAAAB////+BAAAAD///+wOAAAAH///xBwAAAAf//8AAAAAAB///gAAAAAAP///AAAAAAB///YAAAAAAH//4AAAAAAA///2AAAAA4B///AAAAAHwH//8AAAAAfAH9/wAAAAD8AOD8AAAAAPwAAHgAABgAeAAAIAAAT8jwAAAAAAh/4GAAAAAUOj/wAAAAAB4+N/AwAAAAPj5/8PhgAAA/+/vx8AAAAD/zf/PwAAAAP/49//AAAAA/z3v/8AAAA/+P///wAAAf//////ABgD//////4AGAf/////+AAYP//////wABQ//////+AAH///////gAAP//////8AAB//////+AAAD//////wAAAD/////wBgAAf////8ADAAB/////gAIAAH////8AAAAD/////wAAAAP/////AAAAAP////+AAAAAf////gAAAAA////4AAAAAH////AAAAAAP///8AAAAAA////wAAAAAD////gAAAAAP///8AAAAAA////wAAAAAB////gAAAAAH///+AAAAAAf///8AAAAAB////4AAAAAH////oAAAAB/////gAAAAH////+AAAAAP///84AAAAD////iAAAAAP///8AAAAAD////gAAAAAP8=' },
    { size: 32, bits: '/4AAD//EAB//wAAP/0QAD/4AAA/+AAAP+AACH/gAAw94AAcEIAGGAAAj4AADs+IAA+/uAAP7/gAf//4AP//8AP//+Az//+AH//+AB//8CAP/+AAP//gAD//4AAP/4AAD/+AAA//gAAP/4AAB//AAA//wAAP/+AAD/+gAB//AAA8=' },
    { size: 16, bits: '+AP4A/AD4BNAMBWAH+B/4P/C/gH8A/wB/AH8AfwB+AM=' },
    { size: 8, bits: '4cEAePjh4eE=' },
  ],
  off: [
    { size: 64, bits: 'PwD/Hjef//r/AvceP928s/8G+34//xSD/z77/H5/nN+/GPv//j+c/4MMf//4B5j/A447/xgH+P8H3zj3GP/548/fEPfP/+Hjzz4AFh//h8CAPwAPHv+P3Ah7wAccfP/+A/8AB/wc/w/D3gHF/B9/P4fe+cX8D945x/z54/4fxhlH/Pzz/v/CZn/+ffH//eD+//59/f//8f4//P7j///3/zx88vf+eP//HA3x/7YAD/8Nz63/YIMD/znPHf9w74P+Oc8df/B/B/g5w44B+B//+ADAB0H8H//wHBADAfgfz3geEBEY/j/Dfr8MMBx/P8Abvw/wPv/Pww+/H/Ev/9/CJ/8f+f7/7+h//////h/v+H//9/B/Hw/8+//mwP4/H//5//+A/hsH//jG/4D+P/Pv/8b3hBw/5/x//ueeAa/n/P/+D/4B9/P+//4P/xn/8f7/Hg3/uOHh/r6eH//04AHNH44/HnzzJ8AdwjEOGfu/wAnGeY4D/4HAP+55/AH8AP87/BN/AW34/zH8XzzDDvj9Mf/+5ufM+Pwz/8HGb8B4fx+f8IAnAH5/nw/4gEfB/f8PH/HBw8fwHw4/4/Pjx6Gf//9/8fOPA9///z3w8B5/R/f/jjP4AOBB5/+MD/CA4LPH/+AAcADgPwd/8YAgAHz/HzvzgkAAf//+OYP/nGD///g=' },
    { size: 32, bits: '8PN77ff+f2uy/+MvG18r7bcNv5gHAy/+nwPi957547X+7f+O/v//32bP4P97L8kfWyfHfCAQ47xwRveX88f7k/f//8/9z3Pv/w5x//2gfe/z8f3/M/zJ97cm14O+ofCH4WE+9f2LrOU8gY7zfdmcc/fMM7/6XAiZ/AQM8326D/4=' },
    { size: 16, bits: 'zftfF1N+sd3/+3uPVZ7J2f/b8s9er/DJ2W1pLfoH4i0=' },
    { size: 8, bits: 'v9/7u/vLttM=' },
  ],
}
