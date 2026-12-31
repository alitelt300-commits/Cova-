// بيانات مشروع Firebase
const FB={apiKey:"AIzaSyCkMA01lx8Cwmsb9sI_vUkS_SiP2XVpOEI",authDomain:"cova-stor.firebaseapp.com",projectId:"cova-stor",appId:"1:1088387632255:web:2a1f66064528516a8d434a"};
// محافظات مصر وسعر الشحن الافتراضي
const CITIES="القاهرة,الجيزة,القليوبية,الإسكندرية,البحيرة,مطروح,الدقهلية,الشرقية,الغربية,المنوفية,كفر الشيخ,دمياط,بورسعيد,الإسماعيلية,السويس,شمال سيناء,جنوب سيناء,البحر الأحمر,الفيوم,بني سويف,المنيا,أسيوط,سوهاج,قنا,الأقصر,أسوان,الوادي الجديد".split(',');
const SHIPPING=Object.fromEntries(CITIES.map(c=>[c,75]));
const WHATSAPP="201094025274";
// مفتاح CallMeBot: حطه بين العلامتين عشان الطلب يوصلك واتساب لوحده
const CALLMEBOT_KEY="5234568";
const notify=m=>{if(CALLMEBOT_KEY)fetch(`https://api.callmebot.com/whatsapp.php?phone=${WHATSAPP}&text=${encodeURIComponent(m)}&apikey=${CALLMEBOT_KEY}`,{mode:'no-cors',keepalive:true}).catch(()=>{})};
