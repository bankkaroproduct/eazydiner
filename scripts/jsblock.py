"""Extract a top-level `const NAME = ...;` by balancing brackets.

Regex cannot do this safely: the blocks contain apostrophes inside comments,
semicolons inside strings, and nested braces. This walks the text instead,
skipping strings and both comment forms.
"""
import re

def find(src, name):
    m = re.search(r"^const\s+%s\s*=\s*" % name, src, re.M)
    if not m:
        return None
    i, depth, instr, esc = m.end(), 0, None, False
    n = len(src)
    while i < n:
        c = src[i]
        if instr:
            if esc:            esc = False
            elif c == '\\':    esc = True
            elif c == instr:   instr = None
            i += 1; continue
        # comments
        if c == '/' and i + 1 < n:
            if src[i+1] == '/':
                j = src.find('\n', i)
                i = n if j < 0 else j + 1
                continue
            if src[i+1] == '*':
                j = src.find('*/', i + 2)
                i = n if j < 0 else j + 2
                continue
        if c in "'\"`":
            instr = c
        elif c in '([{':
            depth += 1
        elif c in ')]}':
            depth -= 1
        elif c == ';' and depth == 0:
            return (m.start(), i + 1)
        i += 1
    return None

def block(src, name):
    sp = find(src, name)
    return src[sp[0]:sp[1]] if sp else None
