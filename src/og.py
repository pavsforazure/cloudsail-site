import cairocffi as cairo, math, random, io
from PIL import Image
W,H=1200,630
s=cairo.ImageSurface(cairo.FORMAT_ARGB32,W,H);c=cairo.Context(s)
def rgb(h,a=1):return tuple(int(h[i:i+2],16)/255 for i in (0,2,4))+(a,)
GOLD,IV,MUTE='c9a24a','f3ead8','bdb5a2'
g=cairo.LinearGradient(0,0,0,H);g.add_color_stop_rgb(0,*rgb('050b1f')[:3]);g.add_color_stop_rgb(1,*rgb('1a2a5e')[:3]);c.set_source(g);c.paint()
random.seed(4);c.set_source_rgba(*rgb('e9d7a0',.6))
for _ in range(60):
    x,y=random.uniform(40,760),random.uniform(40,H-40);c.arc(x,y,random.uniform(.6,1.6),0,2*math.pi);c.fill()
c.set_source_rgba(*rgb(GOLD));c.set_line_width(2);c.rectangle(24,24,W-48,H-48);c.stroke()
c.set_line_width(1);c.set_source_rgba(*rgb(GOLD,.6));c.rectangle(34,34,W-68,H-68);c.stroke()
px,pw,py,ph=820,290,100,430
im=Image.open('pawan.jpg').convert('RGBA');iw,ih=im.size;ratio=pw/ph
crop=im.crop((int((iw-ih*ratio)/2),0,int((iw+ih*ratio)/2),ih)).resize((pw,ph))
buf=io.BytesIO();crop.save(buf,'PNG');buf.seek(0);ps=cairo.ImageSurface.create_from_png(buf)
def arch(x,y,w,h):
    r=w/2;c.new_path();c.move_to(x,y+h);c.line_to(x,y+r);c.arc(x+r,y+r,r,math.pi,2*math.pi);c.line_to(x+w,y+h);c.close_path()
c.save();arch(px,py,pw,ph);c.clip();c.set_source_surface(ps,px,py);c.paint();c.restore()
c.set_source_rgba(*rgb(GOLD));c.set_line_width(2);arch(px-10,py-10,pw+20,ph+20);c.stroke()
def face(size,bold=True,italic=False,f='Crimson Text'):
    c.select_font_face(f,cairo.FONT_SLANT_ITALIC if italic else cairo.FONT_SLANT_NORMAL,cairo.FONT_WEIGHT_BOLD if bold else cairo.FONT_WEIGHT_NORMAL);c.set_font_size(size)
cx,cy=152,160;c.set_source_rgba(*rgb(GOLD))
c.set_line_width(2);c.arc(cx,cy,46,0,2*math.pi);c.stroke();c.set_line_width(1);c.arc(cx,cy,40,0,2*math.pi);c.stroke()
face(38);adv=c.text_extents('PT')[4];c.move_to(cx-adv/2,cy+13);c.show_text('PT')
def txt(t,x,y,size,col,bold=True,italic=False,f='Crimson Text'):
    face(size,bold,italic,f);c.set_source_rgba(*rgb(col));c.move_to(x,y);c.show_text(t)
txt('Pawan Tripathi',104,300,84,IV)
txt('Presales Solution Architect',106,352,34,GOLD,False,True)
txt('Bridging the gap from scope of work',106,420,32,IV,False)
txt('to statement of work.',106,460,32,IV,False)
c.set_source_rgba(*rgb(GOLD,.8));c.rectangle(106,498,80,2);c.fill()
txt('Cloud  ·  Data  ·  AI        pawantripathi.com',106,542,24,MUTE,False,f='Liberation Sans')
s.write_to_png('og.png');Image.open('og.png').convert('RGB').save('og.jpg',quality=86)
