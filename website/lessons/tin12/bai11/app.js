const samples={
img:`<figure><img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900" alt="Phong cảnh thiên nhiên" width="420"><figcaption>Ảnh minh họa – hãy kiểm tra nguồn và giấy phép.</figcaption></figure>`,
video:`<video controls width="420" poster="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900"><source src="sample-video.mp4" type="video/mp4">Trình duyệt không hỗ trợ video HTML5.</video><p>Thay sample-video.mp4 bằng tệp video hợp pháp của em.</p>`,
audio:`<audio controls><source src="sample-audio.mp3" type="audio/mpeg">Trình duyệt không hỗ trợ audio HTML5.</audio><p>Thay sample-audio.mp3 bằng tệp âm thanh em có quyền sử dụng.</p>`,
iframe:`<iframe srcdoc="<h2 style='font-family:Arial;color:#087eaa'>Xin chào từ khung nội tuyến!</h2><p>Đây là nội dung minh họa nằm trong iframe.</p>" width="100%" height="220" title="Khung nội tuyến mẫu"></iframe>`
};
const code=document.getElementById('codeInput'), preview=document.getElementById('previewArea'), status=document.getElementById('status');
function run(){const raw=code.value;const safe=raw.replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi,'');preview.innerHTML='';const frame=document.createElement('iframe');frame.setAttribute('sandbox','');frame.style.width='100%';frame.style.height='260px';frame.style.border='0';frame.srcdoc='<!doctype html><html><head><meta charset="utf-8"><style>body{font:14px Arial;color:#24334b;padding:10px}img,video,iframe{max-width:100%}figcaption,p{line-height:1.5}</style></head><body>'+safe+'</body></html>';preview.appendChild(frame);status.textContent='Đã cập nhật bản xem trước';}
function choose(name){code.value=samples[name];document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.sample===name));run();}
document.querySelectorAll('.tab').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.sample)));
document.getElementById('runBtn').addEventListener('click',run);
document.getElementById('resetBtn').addEventListener('click',()=>choose(document.querySelector('.tab.active').dataset.sample));
choose('img');
document.getElementById('menuBtn').addEventListener('click',()=>document.querySelector('nav').classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('nav').classList.remove('open')));
document.querySelectorAll('.copyPrompt').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Đã sao chép ✓'}catch(e){b.textContent='Hãy chọn và sao chép nội dung'}}));
const questions=[
{q:'Thuộc tính nào của thẻ img chỉ đường dẫn đến tệp ảnh?',a:['alt','src','width','height'],c:1,e:'src xác định đường dẫn tới tệp ảnh; alt cung cấp văn bản thay thế.'},
{q:'Thuộc tính nào giúp trình duyệt hiển thị nút phát/tạm dừng cho media?',a:['poster','controls','autoplay','target'],c:1,e:'controls hiển thị các thành phần điều khiển media.'},
{q:'Thẻ nào dùng để chèn âm thanh vào trang web?',a:['<sound>','<music>','<audio>','<iframe>'],c:2,e:'Dùng thẻ audio; có thể khai báo source bên trong.'},
{q:'Muốn liên kết mở nội dung trong một iframe có name="clubFrame", target cần là gì?',a:['_blank','clubFrame','_self','iframe'],c:1,e:'Giá trị target phải trùng với name của iframe.'},
{q:'Khi sử dụng ảnh trên Internet, việc nào phù hợp nhất?',a:['Dùng bất kỳ ảnh nào','Xóa watermark','Kiểm tra nguồn và giấy phép, ghi công khi cần','Chỉ cần ghi “Google”'],c:2,e:'Cần kiểm tra nguồn, giấy phép và điều kiện ghi công.'}
];
function renderQuiz(){const box=document.getElementById('quizBox');box.innerHTML=questions.map((q,i)=>`<div class="question"><h3>${i+1}. ${q.q}</h3>${q.a.map((a,j)=>`<label><input type="radio" name="q${i}" value="${j}">${a.replaceAll('<','&lt;').replaceAll('>','&gt;')}</label>`).join('')}<div class="feedback" id="f${i}"></div></div>`).join('')+`<button class="btn primary" id="submitQuiz">Nộp câu trả lời</button>`;document.getElementById('submitQuiz').addEventListener('click',grade);}
function grade(){let score=0,answered=0;questions.forEach((q,i)=>{const sel=document.querySelector(`input[name=q${i}]:checked`);const f=document.getElementById('f'+i);if(sel){answered++;if(+sel.value===q.c){score++;f.textContent='✓ Chính xác. '+q.e}else f.textContent='↻ Chưa đúng. '+q.e}else f.textContent='Chưa chọn đáp án. '+q.e;});document.getElementById('scoreText').textContent=`Kết quả: ${score}/${questions.length} đúng · Đã trả lời ${answered}/${questions.length}`;}
renderQuiz();document.getElementById('restartQuiz').addEventListener('click',()=>{renderQuiz();document.getElementById('scoreText').textContent='Chưa hoàn thành bài kiểm tra';});
document.getElementById('saveReflection').addEventListener('click',()=>{const v=document.getElementById('reflection').value.trim();if(!v){document.getElementById('reflectionStatus').textContent='Hãy nhập phản hồi trước khi lưu.';return;}try{localStorage.setItem('bai11_exit_ticket',v);document.getElementById('reflectionStatus').textContent='Đã lưu trên thiết bị này ✓';}catch(e){document.getElementById('reflectionStatus').textContent='Trình duyệt không cho phép lưu cục bộ.';}});
