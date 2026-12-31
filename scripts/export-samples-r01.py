import json,os,csv,zipfile,textwrap,math
from pathlib import Path
import xlsxwriter
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import simpleSplit
from reportlab.lib.colors import HexColor
for f,t in [('R',''),('B','-Bold')]:fm.registerFont(TTFont(f,'/usr/share/fonts/truetype/dejavu/DejaVuSans'+t+'.ttf'))
import subprocess
d=json.loads(subprocess.check_output(["node","--import","tsx","-e","process.stdout.write(JSON.stringify(require('./src/engineering-samples/index.ts')))"]))
I,S,C,J,F,D,L=[d[k] for k in ('INSTRUMENT_RECORDS','IO_SIGNAL_RECORDS','CABLE_RECORDS','JUNCTION_BOX_RECORDS','AS_RECEIVED_FINDINGS','SAMPLE_DOCUMENTS','PT101_LOOP_REFERENCE')]
join=', '.join
def rng(r):return f"{r['lower']}–{r['upper']} {r['unit']}" if r else '—'
dark='#10372F';green='#18664F';pale='#E9F4EF';ink='#17342E';white='#FFFFFF'
out=Path('public/engineering-samples');out.mkdir(exist_ok=True)
for l in ['en','vi']:
 def T(v,e):return v if l=='vi' else e
 label=l.upper()
 def path(n):return str(out/f'HaiLam-{n}-{label}-R01')
 def status(f):return T('Cần làm rõ' if f['reviewStatus']=='For Clarification' else 'Đang mở',f['reviewStatus'])
 warn=T('DỮ LIỆU MINH HỌA   /   KHÔNG DÙNG ĐỂ THI CÔNG','ILLUSTRATIVE SAMPLE   /   NOT FOR CONSTRUCTION')
 tables=[]
 def add(h,rows,widths,vi,en):tables.append((h.split('|'),rows,widths,T(vi,en)))
 add(T('Tag|Thiết bị liên quan|Chức năng|Tín hiệu','Tag|Equipment|Service|Signals'),[[x['tag'],join(x['associatedEquipmentIds']),x['service'][l],join(y['signalId'] for y in S if y['parentTag']==x['tag'])] for x in I],[13,19,33,35],'Trích xuất tag từ P&ID mẫu. Các liên kết biểu thị tham chiếu dữ liệu, không thể hiện tuyến ống.','Tag extraction from the sample P&ID. Equipment references indicate data relationships only, without piping topology.')
 add(T('Tag|Loại thiết bị|Dải đo|Tín hiệu|I/O|Hồ sơ','Tag|Instrument type|Range|Signal|I/O|References'),[[x['tag'],x['instrumentType'][l],rng(x['range']),x['signalStandard'],join(x['ioTypes']),join(x['documentReferences'])] for x in I],[10,25,13,14,11,27],'Bốn thiết bị có tham chiếu I/O. Bộ mẫu chỉ kèm phiếu thông số PT-101.','All four instruments have I/O references. The sample package contains one datasheet for PT-101.')
 add(T('Tag|Mã tín hiệu|Chức năng|I/O|Kênh PLC-01|Tín hiệu|Dải đo','Tag|Signal ID|Description|I/O|PLC-01 channel|Signal|Range'),[[x['parentTag'],x['signalId'],x['description'][l],x['ioType'],x['channelReference'],x['signalStandard'],rng(x['engineeringRange'])] for x in S],[10,21,23,6,14,14,12],'03 AI   /   00 AO   /   02 DI   /   01 DO     •     XV-104 có một lệnh mở và hai tín hiệu phản hồi vị trí.','03 AI   /   00 AO   /   02 DI   /   01 DO     •     XV-104 has one open command and two position feedback signals.')
 add(T('Nhóm|Trường dữ liệu|Giá trị mẫu','Group|Field|Sample value'),[
 ['PT-101',T('Chức năng','Service'),I[0]['service'][l]],['PT-101',T('Thiết bị liên quan','Equipment'),'P-101'],['PT-101','LRV / URV','0 bar / 10 bar'],['PT-101','Span','10 bar'],['I/O','AI-01','PT101_PV  /  4–20 mA'],['PLC-01','HMI','HMI-PT101'],['JB-101',T('Tham chiếu','Reference'),'ES-05  /  ES-06  /  ES-07']],[20,32,48],'PT-101 • Chưa xác định áp suất tương đối hay tuyệt đối. Cần xác nhận điều kiện quá trình trước khi chọn thiết bị.','PT-101 • Gauge or absolute reference remains unspecified. Confirm process conditions before equipment selection.')
 add(T('Dòng điện (mA)|Khoảng đo (%)|Áp suất (bar)','Input (mA)|Span (%)|Pressure (bar)'),[[x['currentMa'],x['percentSpan'],x['engineeringValue']] for x in L['scalingPoints']],[33,33,34],'PT-101 • Đường tín hiệu logic qua JB-101 tới PLC-01 và HMI. Không chỉ định cầu đấu hoặc nguồn cấp.','PT-101 • Logical signal path via JB-101 to PLC-01 and HMI. Physical terminals and power supply are unspecified.')
 add(T('Mã cáp|Điểm đầu|Điểm cuối|Mã tín hiệu|Số tín hiệu','Cable ID|From|To|Signal IDs|Signals'),[[x['cableId'],x['fromReference'],x['toReference'],join(x['signalIds']),len(x['signalIds'])] for x in C],[20,13,13,43,11],'Bốn cáp nhánh và một cáp trục tham chiếu cùng sáu tín hiệu. Chưa xác định cấu tạo cáp hoặc phân tách tín hiệu.','Four field references and one trunk reference carry six distinct signal IDs. Cable construction and segregation remain open.')
 add(T('Tag|Mã tín hiệu|Cáp vào|Liên kết logic|Cáp ra|Đích','Tag|Signal ID|Incoming cable|Logical reference|Outgoing cable|Destination'),[[x[k] for k in ['instrumentTag','signalId','incomingCableId','logicalConnectionReference','outgoingCableId','destinationReference']] for x in J],[10,20,18,18,18,16],'JB-101 • Mã liên kết dùng để đối chiếu tài liệu. Số cầu đấu vật lý cần được xác định trong thiết kế chi tiết.','JB-101 • References support document reconciliation. Physical terminal assignments require detailed design.')
 add(T('Mã / Tag|Đối chiếu|Phát hiện ban đầu|Ảnh hưởng tiềm năng|Đề xuất xử lý|Trạng thái','ID / Tag|Sources|Initial finding|Potential impact|Recommended action|Initial status'),[[x['findingId']+' / '+x['associatedTag'],x['sourceDocumentId']+' / '+x['comparisonDocumentId'],x['observation'][l],x['potentialImpact'][l],x['recommendedAction'][l],status(x)] for x in F],[10,9,23,21,25,12],'Bộ hồ sơ đầu vào    /    07 tài liệu    /    05 phát hiện    /    03 cần làm rõ    /    02 đang mở','Initial review    /    07 source documents    /    05 findings    /    03 for clarification    /    02 open')
 add(T('Mã|Tag|Ban đầu|Cập nhật trong bản minh họa R01','ID|Tag|Initial status|Reconciliation in sample R01'),[[x['findingId'],x['associatedTag'],status(x),x['resolutionNote'][l]] for x in F],[12,12,18,58],'Đối chiếu ES-01 đến ES-07 theo tag, I/O, dải đo và tham chiếu cáp. ES-08 và ES-09 là hai hồ sơ đầu ra.','Review of ES-01 through ES-07 by tag, I/O, range and cable reference. ES-08 and ES-09 are the two review outputs.')
 names=['Tags','Index','IO','PT101','Loop','Cables','JB','Findings','Review']
 book=xlsxwriter.Workbook(path('Engineering')+'.xlsx')
 def fmt(bg,fg,b=False,size=11):return book.add_format(dict(bg_color=bg,font_color=fg,bold=b,font_size=size,text_wrap=True,valign='vcenter',indent=1))
 title=fmt(dark,white,True,14);head=fmt(green,white,True);sub=fmt(pale,dark);body=[fmt('#F6F9F8',ink),fmt(white,ink)]
 with zipfile.ZipFile(path('CSV')+'.zip','w',8) as z:
  for i,(h,rows,widths,note) in enumerate(tables):
   doc=D[i];sh=book.add_worksheet(doc['id']+' '+names[i]);sh.hide_gridlines(2);sh.set_landscape();sh.fit_to_pages(1,1);sh.set_paper(9);sh.freeze_panes(4,1);sh.set_tab_color(green if i<7 else '#AD4C31')
   for r,(msg,style) in enumerate([(doc['id']+'    /    '+doc['title'][l],title),(doc['documentNumber']+'    •    R01    |    '+warn,sub),(note,sub)]):
    sh.merge_range(r,0,r,len(h)-1,msg,style);sh.set_row(r,34)
   sh.write_row(3,0,h,head);sh.set_row(3,36)
   for j,x in enumerate(widths):sh.set_column(j,j,max(19,x*1.6))
   for r,row in enumerate(rows,4):
    sh.set_row(r,92 if i==7 else 56);sh.write_row(r,0,row,body[r%2])
    if i==4:
     sh.write_formula(r,1,f'=(A{r+1}-4)/16*100',body[r%2],row[1]);sh.write_formula(r,2,f'=B{r+1}/100*10',body[r%2],row[2])
   sh.autofilter(3,0,len(rows)+3,len(h)-1);sh.set_footer('&LHải Lam E&&C   |   info@hailamec.com&R'+warn)
   import io
   s=io.StringIO();wr=csv.writer(s);wr.writerow(['Document','Revision','Status']+h)
   for row in rows:wr.writerow([doc['documentNumber'],'R01',warn]+row)
   z.writestr('SAMPLE_'+doc['id']+'_'+names[i]+'.csv',s.getvalue().encode('utf-8-sig'))
 book.close()
 for pack,ids in [('Portfolio',list(range(9))),('Review',[7,8])]:
  pdf=Canvas(path(pack)+'.pdf',pagesize=(842,596))
  pdf.setTitle('Hải Lam E&C | I&C '+pack+' | '+label+' | R01');pdf.setAuthor('Hải Lam Engineering & Construction')
  def box(x,y,w,h,color):
   pdf.setFillColor(HexColor(color));pdf.rect(x,596-y-h,w,h,stroke=0,fill=1)
  def tx(x,y,msg,size=10,style='R',color=ink):
   pdf.setFillColor(HexColor(color));pdf.setFont(style,size);pdf.drawString(x,596-y,str(msg))
   assert x+fm.stringWidth(str(msg),style,size)<842,(msg,size)
  def lines(x,y,w,msg,size=11,style='R',color=ink):
   for a in simpleSplit(msg,style,size,w):tx(x,y,a,size,style,color);y+=size*1.34
   return y
  for page,i in enumerate(ids,1):
   doc=D[i];h,rows,widths,note=tables[i]
   pdf.bookmarkPage(doc['id']);pdf.addOutlineEntry(doc['title'][l],doc['id'])
   box(0,0,842,7,green);pdf.drawImage('public/hailam-ec-logo.png',36,532,72,46,mask='auto',preserveAspectRatio=True)
   tx(119,36,'HẢI LAM E&C    /    INSTRUMENTATION & CONTROL',11,'B',dark);tx(119,53,T('Hệ thống xử lý nước giả lập','Fictional water treatment system')+'    •    HL-DEMO-WTP-001',10)
   tx(605,36,doc['documentNumber'],10,'B',green);tx(605,53,'R01     /     '+label+'     /     '+str(page).zfill(2)+'  —  '+str(len(ids)).zfill(2),9)
   box(38,72,766,1,'#BAD3C9');box(38,87,66,31,dark);tx(47,107,doc['id'],13,'B',white)
   tx(117,110,doc['title'][l],22,'B',dark)
   y=lines(38,142,760,note,10.5)+12
   if i in [0,4]:
    vals=[(x['tag'],join(x['associatedEquipmentIds'])) for x in I] if i==0 else [('PT-101','PT101_PV'),('JB-101','CBL-PT101-01'),('PLC-01 / AI-01','CBL-JB101-01'),('HMI-PT101','0–10 bar')]
    for k,(a,b) in enumerate(vals):
     x=38+195*k;box(x,y,181,58,pale);box(x,y,3,58,green);tx(x+13,y+23,a,13,'B',dark);tx(x+13,y+43,b,10)
     if k and i==4:tx(x-13,y+33,'→',11,'B',green)
    y+=72
   size=9.1 if i==7 else 10
   for ri,row in enumerate([h]+rows):
    font='B' if ri==0 else 'R';sz=9 if ri==0 else size
    cells=[simpleSplit(str(v),font,sz,w*7.66-14) for v,w in zip(row,widths)]
    ht=max(29 if ri==0 else (36 if i in [3,4,7] else 43),max(map(len,cells))*sz*1.25+12)
    box(38,y,766,ht,dark if ri==0 else pale if ri%2 else '#F8FAF9')
    x=38
    for cell,w in zip(cells,widths):
     for a,msg in enumerate(cell):tx(x+7,y+(ht-len(cell)*sz*1.25)/2+sz+a*sz*1.25,msg,sz,font,white if ri==0 else ink)
     x+=w*7.66
    y+=ht
   print(l,i,round(y))
   assert y<536
   if i==8:
    y=lines(38,y+23,755,T('Kiểm tra lại R01 không còn phát hiện 5 sai lệch trên theo các quy tắc của bộ mẫu. Kết quả không thay thế phê duyệt thiết kế.','The sample checks no longer detect these five discrepancies in R01. This result does not constitute design approval.'),10,'B',green)
   if y<475:
    box(38,486,766,45,pale);tx(50,504,T('Cần rà soát hồ sơ I&C?','Need an I&C document review?'),10,'B',dark)
    tx(50,521,T('Gửi số bản vẽ, số tag và yêu cầu bàn giao tới info@hailamec.com. Không gửi tài liệu mật.','Email the drawing count, tag count and required outputs to info@hailamec.com. Please omit confidential data.'),9.5)
   box(38,549,766,1,'#BAD3C9');tx(38,570,warn,9,'B','#923B27');tx(533,570,'info@hailamec.com     /     hailamec.com',10,'B',green)
   pdf.linkURL('mailto:info@hailamec.com',(528,18,664,40));pdf.linkURL('https://hailamec.com/'+l+'/',(668,18,797,40));pdf.showPage()
  pdf.save()
