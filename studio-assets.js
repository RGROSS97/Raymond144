const siteOrigin='https://www.raymond144.com/';
const publicAsset=(path)=>siteOrigin+path.split('/').map(encodeURIComponent).join('/');
const renders=[
 ['Courtyard House','Ai Images/AI_Courtyard House.png','AI visualization'],
 ['New Zealand Mountain House','Ai Images/AI_New Zealand Mountian House.png','AI visualization'],
 ['Adaptive Reuse: Urban','Ai Images/Adaptive Reuse Urban.jpg','AI visualization'],
 ['Adaptive Reuse','Ai Images/Adaptive reuse.jpg','AI visualization'],
 ['Edge Study I','Ai Images/Edge 1.jpg','AI visualization'],
 ['Edge Study II','Ai Images/Edge 2.jpg','AI visualization'],
 ['Future Memories','Ai Images/Future Memories 1.jpg','AI visualization'],
 ['Interior Kitchen','Ai Images/Interior Kitchen.jpg','AI visualization'],
 ['Mid-Century Dream II','Ai Images/MidCentury Dream 2.jpg','AI visualization'],
 ['Mid-Century Dream','Ai Images/MidCentury Dream.jpg','AI visualization'],
 ['Mid-Century Modern House','Ai Images/MidCentury Modern House.jpg','AI visualization'],
 ['Modern Oasis','Ai Images/Modern Oasis.jpg','AI visualization'],
 ['Mountain House','Ai Images/Mountain House.jpg','AI visualization'],
 ['Urban Townhouses','Ai Images/Urban Townhouses.jpg','AI visualization'],
 ['Corner Shot','Renders/Corner Shot.PNG','Render'],
 ['Urban Oasis','Renders/URBAN OASIS RENDER REDO 1.PNG','Render']
].map(([title,path,kind])=>({title,url:publicAsset('Personal Work/'+path),kind}));
const drawings=[
 '3DAF7951-2485-41A7-831C-BEB125025F93.PNG','57ABA509-3DB1-439C-A8D4-9BD7C23BDB66.PNG','IMG_0242.jpg','IMG_0512.jpg','IMG_3245.JPG','IMG_5139.JPG','IMG_5151.jpg','IMG_8061.JPG','Legends Never Die Drawing.jpg','UXBAE9568.JPG','65837531037__01803C16-63F8-47DE-B127-A4E030921823.jpg','IMG_0095.jpg','IMG_1704.jpg','IMG_1944.jpg','IMG_1947.jpg','IMG_1949.jpg','IMG_1954.jpg','IMG_5766.jpg','IMG_8135.jpg','IMG_8185.jpg'
].map((filename,i)=>({title:filename==='Legends Never Die Drawing.jpg'?'Legends Never Die':'Drawing '+(i+1),url:publicAsset('Personal Work/Drawings/'+filename),kind:'Original portfolio drawing'}));
const drawingCrops={
 4:[.10,.10,.88,.80], 7:[.17,.13,.81,.91], 8:[.09,.07,.91,.94],
 10:[.02,.18,.98,.91], 13:[.14,.15,.89,.88], 14:[.055,.11,.90,.90],
 15:[.085,.105,.825,.825], 16:[.14,.065,.87,.885]
};
const documents={
 resume:publicAsset('Documents/Raymond_Gross_Resume.pdf'),
 professional:publicAsset('Documents/Profession Portfolio 2025.pdf'),
 academic:publicAsset('Documents/Grad school Portfolio 2022.pdf')
};
// Original OTHERSELF songs and their supplied embedded cover artwork.
const approvedTracks=[
 {title:'Good Old Days',url:'music-good-old-days.mp3',cover:'music-good-old-days.webp',duration:206.904},
 {title:'Make a Move',url:'music-make-a-move.mp3',cover:'music-make-a-move.webp',duration:386.280},
 {title:'One Of Us',url:'music-one-of-us.mp3',cover:'music-one-of-us.webp',duration:329.904}
];
