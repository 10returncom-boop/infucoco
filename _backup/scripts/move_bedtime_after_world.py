import re, io, sys
p = 'index-v2.html'
s = io.open(p, encoding='utf-8').read()

start_tag = '<!-- ============ 睡前故事 ============ -->'
i = s.find(start_tag)
if i < 0:
    print('start not found'); sys.exit(1)
end_tag = '\n</section>'
j = s.find(end_tag, i)
if j < 0:
    print('end not found'); sys.exit(1)
j += len(end_tag)
block = s[i:j]
rest = s[:i] + s[j:]

intro_tag = '<!-- ============ INTRO'
k = rest.find(intro_tag)
if k < 0:
    print('intro not found'); sys.exit(1)
out = rest[:k] + block + '\n\n' + rest[k:]
io.open(p, 'w', encoding='utf-8', newline='').write(out)
print('moved, block chars=%d' % len(block))
