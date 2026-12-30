const milk = ['牛奶','燕麦奶 +¥4'];
const ice = ['正常冰','少冰'];
const grind = ['原豆','手冲研磨','意式研磨'];
const hot = {温度:['热','冰']}, white = {...hot,奶类:milk}, cold = {冰量:ice}, icedMilk = {...cold,奶类:milk};
const groups = ['经典咖啡','创意特调','手冲冷萃','茶与可可'];
const english = ['Classics','Signatures','Slow Bar','Tea & Cocoa'];
const drinks = [
  [
    ['black','美式咖啡','Americano',22,'黑巧克力 · 烤坚果',{温度:['冰','热']}],
    ['flat','馥芮白','Flat White',28,'双份浓缩 · 丝滑鲜奶',white],
    ['espresso','意式浓缩','Espresso',18,'双份 · 热饮'],
    ['latte','拿铁','Caffè Latte',28,'浓缩 · 鲜奶',white],
    ['cap','卡布奇诺','Cappuccino',28,'厚奶泡 · 热饮',{奶类:milk}],
    ['mocha','摩卡','Mocha',32,'黑巧克力 · 浓缩',white]
  ],[
    ['salt','海盐奶盖拿铁','Sea Salt Latte',32,'轻咸奶盖，醇厚浓缩，尾调带一点焦糖甜。',icedMilk],
    ['orange','香橙气泡美式','Orange Tonic',32,'鲜橙的酸甜，遇上汤力水和双份浓缩。',cold],
    ['coco','生椰拿铁','Coconut Latte',30,'椰乳 · 浓缩',cold],
    ['osman','桂花酒酿拿铁','Osmanthus Latte',34,'桂花蜜 · 米酿',white],
    ['plum','青梅气泡咖啡','Plum Espresso Soda',32,'青梅 · 苏打水',cold],
    ['hazel','榛果燕麦拿铁','Hazelnut Oat Latte',34,'榛果 · 燕麦奶',hot]
  ],[
    ['v60','耶加雪菲手冲','Yirgacheffe Pour Over',38,'茉莉 · 白桃',hot],
    ['drip','蕙兰手冲','Huila Pour Over',36,'红苹果 · 蜂蜜',hot],
    ['yunnan','云南手冲','Yunnan Pour Over',36,'李子 · 红糖',hot],
    ['brew','经典冷萃','Cold Brew',28,'低温浸泡 · 焦糖',cold],
    ['nitro','氮气冷萃','Nitro Cold Brew',32,'细腻气泡 · 冷饮'],
    ['lemon','柠檬冷萃','Lemon Cold Brew',30,'黄柠檬 · 蜂蜜',cold]
  ],[
    ['matcha','抹茶拿铁','Matcha Latte',30,'细磨宇治抹茶，和冰牛奶一起轻轻搅开。',icedMilk],
    ['tea','伯爵鲜奶茶','Earl Grey Milk Tea',26,'佛手柑 · 红茶',white],
    ['hoji','焙茶拿铁','Hojicha Latte',28,'焙茶 · 烤栗香',white],
    ['choc','浓郁可可','Dark Chocolate',28,'黑巧克力 · 鲜奶',white],
    ['peach','白桃乌龙','Peach Oolong',24,'白桃 · 乌龙茶',cold],
    ['mint','薄荷青柠苏打','Mint Lime Soda',24,'薄荷叶 · 青柠',cold]
  ]
].flatMap((rows,i)=>rows.map(([id,name,en,price,notes,options={}])=>({
  id,name,en,price,notes,options,type:groups[i],photo:['flat','orange','salt','matcha'].includes(id)
})));
const beans = [
  ['sun','巴西 · 米纳斯','Brazil Minas',108,'中深烘焙 · 榛果、太妃糖',340],
  ['dusk','埃塞 · 耶加雪菲','Ethiopia Yirgacheffe',138,'浅烘焙 · 茉莉、蜜桃',340],
  ['huila','哥伦比亚 · 蕙兰','Colombia Huila',98,'中浅烘焙 · 红苹果、蜂蜜',250],
  ['cloud','云南 · 保山','Yunnan Baoshan',88,'中度烘焙 · 李子、红糖',250]
].map(([id,name,en,price,notes,g])=>({id,name,en,price,notes,g,photo:true,options:{重量:[g+'g',2*g+'g 双袋'],研磨:grind}}));
const goods = [
  ['mug','陶瓷马克杯','Diner Mug',89,'奶油白 · 酒红把手 · 350 ml'],
  ['steel','奶油随行保温杯','Travel Tumbler',159,'奶油白 · 可可盖 · 350 ml'],
  ['glass','玻璃咖啡杯','Espresso Glass',59,'竖纹玻璃 · 150 ml'],
  ['tote','咖啡花帆布袋','Blossom Tote',69,'原色棉帆布 · 35 × 40 cm']
].map(([id,name,en,price,notes])=>({id,name,en,price,notes,photo:true,options:{}}));
const products=[...drinks,...beans,...goods];
const stores=[
  ['上海','静安','Jing’an','梧桐里 17 号一层','08:00 – 18:00','09:00 – 19:00','store'],
  ['深圳','宝安','Bao’an','滨海艺坊 5 栋 102','08:00 – 19:00','09:00 – 20:00','baoan'],
  ['广州','南沙','Nansha','榕湾街 26 号一层','08:30 – 18:30','09:00 – 19:30','nansha']
].map(([city,area,en,address,weekday,weekend,image])=>({city,area,en,address,weekday,weekend,image,name:city+area+'店'}));

const bakery=[
 ['croissant','黄油可颂','Butter Croissant',19,'发酵黄油 · 蜂窝酥层'],
 ['roll','肉桂卷','Cinnamon Roll',22,'红糖肉桂 · 糖霜'],
 ['basque','巴斯克芝士蛋糕','Basque Cheesecake',32,'焦糖表皮 · 柔软芝心'],
 ['layer','黑巧克力蛋糕','Chocolate Cake',34,'黑巧甘纳许 · 可可海绵']
].map(([id,name,en,price,notes],i)=>({id,name,en,price,notes,photo:true,options:{},type:i<2?'面包':'蛋糕'}));
groups.push('面包','蛋糕');
english.push('Bread','Cakes');
products.push(...bakery);
const tasting=[
'Dark chocolate · roasted nuts','Double espresso · silky milk','Double shot · hot','Espresso · fresh milk','Thick foam · hot','Dark chocolate · espresso',
'Salted cream over espresso, with a caramel finish.','Fresh orange, tonic water and a double espresso.','Coconut milk · espresso','Osmanthus honey · fermented rice','Green plum · soda','Hazelnut · oat milk',
'Jasmine · white peach','Red apple · honey','Plum · brown sugar','Cold-steeped · caramel','Fine bubbles · chilled','Lemon · honey',
'Stone-ground Uji matcha stirred into ice-cold milk.','Bergamot · black tea','Roasted tea · chestnut','Dark chocolate · fresh milk','White peach · oolong','Mint · lime',
'Medium dark · hazelnut, toffee','Light · jasmine, peach','Medium light · red apple, honey','Medium · plum, brown sugar',
'Cream · burgundy handle · 350 ml','Cream · cocoa lid · 350 ml','Ribbed glass · 150 ml','Natural canvas · 35 × 40 cm',
'Cultured butter · flaky layers','Brown sugar · cinnamon glaze','Burnished top · creamy centre','Dark ganache · cocoa sponge'];
products.forEach((p,i)=>p.description=tasting[i]);
const labels={'温度':'Temperature','热':'Hot','冰':'Iced','奶类':'Milk','牛奶':'Dairy','燕麦奶 +¥4':'Oat +¥4','冰量':'Ice','正常冰':'Regular','少冰':'Less','重量':'Weight','研磨':'Grind','原豆':'Whole beans','手冲研磨':'Pour over','意式研磨':'Espresso','500g 双袋':'500g · 2 bags','680g 双袋':'680g · 2 bags'};
